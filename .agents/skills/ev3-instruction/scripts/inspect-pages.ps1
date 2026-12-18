param([Parameter(Mandatory)][string]$Path)
$ErrorActionPreference='Stop'
$file=(Resolve-Path -LiteralPath $Path).Path
$entries=tar.exe -tf $file
if($LASTEXITCODE){throw "Cannot list $file"}
if($entries -cnotcontains 'model.ins'){Write-Warning "No model.ins in $file"; return}
$data=tar.exe -xOf $file model.ins
if($LASTEXITCODE){throw "Cannot read model.ins in $file"}
$xml=New-Object System.Xml.XmlDocument
$xml.XmlResolver=$null
$raw=$data -join [Environment]::NewLine
if($raw -match '<!DOCTYPE'){throw 'Unsupported XML declaration'}
$xml.LoadXml($raw)
$pages=$xml.SelectNodes('/Instruction/Pages/Page')
if(!$pages.Count){Write-Warning "No recognized pages in $file"; return}
$i=0
foreach($page in $pages){
 $i++
 [pscustomobject]@{
  Model=(Split-Path $file -Leaf)
  Page=$i
  StepIndexes=($page.SelectNodes('.//Step/@SerializedIndex') | ForEach-Object {$_.Value}) -join ','
  SizeGuides=$page.SelectNodes('.//SizeGuide[@GUID]').Count
  Arrows=$page.SelectNodes('.//Arrow[@GUID]').Count
  Images=$page.SelectNodes('.//Image[@GUID]').Count
 }
}