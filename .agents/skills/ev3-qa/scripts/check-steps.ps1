param([Parameter(Mandatory)]$Expected,[Parameter(Mandatory)]$Actual,[Parameter(Mandatory)]$Inventory)
$ErrorActionPreference='Stop'
$limits=@{}
foreach($r in (Import-Csv -LiteralPath $Inventory -Encoding UTF8)){
 if($r.element -notmatch '^\d+$' -or $r.limit -notmatch '^[1-9]\d*$' -or !$r.evidence -or $limits.ContainsKey($r.element)){throw "Invalid inventory $($r.element)"}
 $limits[$r.element]=[int]$r.limit
}
function Read-AssemblySteps($path){
 $count=@{}
 $seq=0
 $seen=@{}
 $rows=@(Import-Csv -LiteralPath $path -Encoding UTF8)
 if(!$rows.Count){throw "Empty $path"}
 foreach($r in $rows){
  foreach($field in 'seq','scope','step','kind','element','location','orientation','source'){
   if(!$r.$field -or $r.$field -match '^\s*$|\|'){throw "Invalid $field in $path"}
  }
  $key="$($r.scope)|$($r.step)"
  if($r.seq -ceq [string]($seq+1)){
   if($seen.ContainsKey($key)){throw "Repeated step $key"}
   $seen[$key]=$true
   $current=$key
   $seq++
  }elseif($seq -eq 0 -or $r.seq -cne [string]$seq -or $key -cne $current){throw "Step order $key in $path"}
  if($r.kind -ceq 'part'){
   $id=$r.element
   if(!$limits.ContainsKey($id)){throw "Unknown element $id at $key"}
   $count[$id]++
   if($count[$id] -gt $limits[$id]){throw "Over limit $id at $key"}
  }elseif($r.kind -cne 'action'){throw "Invalid kind at $key"}
  "$seq|$key|$($r.kind)|$($r.element)|$($r.location)|$($r.orientation)"
 }
}
$left=@(Read-AssemblySteps $Expected | Sort-Object -CaseSensitive)
$right=@(Read-AssemblySteps $Actual | Sort-Object -CaseSensitive)
$diff=Compare-Object $left $right -CaseSensitive
if($diff){$diff | Format-Table -AutoSize | Out-String | Write-Output; throw 'Step mismatch'}
"CSV OK ($($left.Count) rows)"