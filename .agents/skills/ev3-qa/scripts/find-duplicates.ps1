param([Parameter(Mandatory)][string]$Path)
$ErrorActionPreference='Stop'
$lines=tar.exe -xOf (Resolve-Path -LiteralPath $Path).Path model.ldr
if($LASTEXITCODE -ne 0){throw 'Cannot read model.ldr'}
$defs=@{}
$root=$null
$n=0
foreach($line in $lines){
 $n++
 if($line -match '^0 FILE (.+)$'){
  $name=$Matches[1].Trim()
  if(!$root){$root=$name}
  if($defs.ContainsKey($name)){throw "Duplicate definition $name"}
  $defs[$name]=@()
  $step=1
 }elseif($line -match '^0 (STEP|ROTSTEP)\b'){$step++}
 elseif($line -match '^1\s'){
  $t=$line.Trim() -split '\s+',15
  if(!$name -or $t.Count -ne 15){throw "Invalid placement at $n"}
  $defs[$name]+=@{id=$t[14];pose=[double[]]$t[2..13];at="s$step#$n"}
 }
}
if(!$root){throw 'No root FILE'}
$seen=@{}
$stats=@{parts=0;hits=0}
function Visit-Assembly($model,$parent,$scope,$ancestors){
 if($ancestors -contains $model){throw "Cycle at $scope"}
 foreach($item in $defs[$model]){
  $id=$item.id
  $where="$scope/$($item.at)/$id"
  $localPose=$item.pose
  $world=[double[]](0,0,0,0,0,0,0,0,0,0,0,0)
  for($i=0;$i -lt 3;$i++){
   $world[$i]=$parent[$i]
   for($k=0;$k -lt 3;$k++){
    $v=$parent[3+3*$i+$k]
    $world[$i]+=$v*$localPose[$k]
    for($j=0;$j -lt 3;$j++){
     $world[3+3*$i+$j]+=$v*$localPose[3+3*$k+$j]
    }
   }
  }
  if($defs.ContainsKey($id)){
   Visit-Assembly $id $world $where ($ancestors+@($model))
  }else{
   if($id -notmatch '\.dat$'){throw "Unknown reference $where"}
   $stats.parts++
   $key=$id+'|'+(($world | ForEach-Object {[math]::Round($_,4)}) -join ',')
   if($seen.ContainsKey($key)){
    $stats.hits++
    "Review $($seen[$key]) and $where"
   }else{$seen[$key]=$where}
  }
 }
}
Visit-Assembly $root @(0,0,0,1,0,0,0,1,0,0,0,1) $root @()
if(!$stats.parts){throw 'No parts read'}
"$Path parts=$($stats.parts) candidates=$($stats.hits)"
