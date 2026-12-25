# Unit checks for HomePaint paint-calculator pack suggestion boundary values
# Mirrors paint-calculator.html window.HP_PAINT_PACK logic exactly.

function Round-Displayed1([double]$val) {
  $clamped = [Math]::Max(0.0, $val)
  return [double]::Parse($clamped.ToString("F1", [System.Globalization.CultureInfo]::InvariantCulture), [System.Globalization.CultureInfo]::InvariantCulture)
}

function Format-PackHint([double]$litres) {
  $displayL = Round-Displayed1 $litres
  if ($displayL -le 0) { return "0 L" }
  $rem = [int][Math]::Ceiling($displayL)
  $parts = @()
  foreach ($sz in @(20, 10, 4, 1)) {
    $cnt = [int][Math]::Floor($rem / $sz)
    if ($cnt -gt 0) {
      $parts += "${cnt}×${sz}L"
      $rem -= $cnt * $sz
    }
  }
  return ($parts -join " + ")
}

function Format-PuttyBags([double]$kg) {
  $displayKg = Round-Displayed1 $kg
  if ($displayKg -le 0) { return "Not needed (repaint)" }
  $rem = [int][Math]::Ceiling($displayKg)
  $b40 = [int][Math]::Floor($rem / 40)
  $rem -= $b40 * 40
  $b20 = 0; $b5 = 0
  if ($rem -gt 20) { $b40 += 1 }
  elseif ($rem -gt 5) { $b20 = 1 }
  elseif ($rem -gt 0) { $b5 = 1 }
  $parts = @()
  if ($b40 -gt 0) { $parts += "${b40}×40kg" }
  if ($b20 -gt 0) { $parts += "${b20}×20kg" }
  if ($b5 -gt 0) { $parts += "${b5}×5kg" }
  return ($parts -join " + ")
}

$cases = @(
  @{ fn = "pack";  in = 0.0;                  exp = "0 L" },
  @{ fn = "pack";  in = 4.0;                  exp = "1×4L" },
  @{ fn = "pack";  in = 4.000000000000001;    exp = "1×4L" },
  @{ fn = "pack";  in = 4.01;                 exp = "1×4L" },
  @{ fn = "pack";  in = 4.04;                 exp = "1×4L" },
  @{ fn = "pack";  in = 4.06;                 exp = "1×4L + 1×1L" },
  @{ fn = "pack";  in = 4.1;                  exp = "1×4L + 1×1L" },
  @{ fn = "pack";  in = 10.0;                 exp = "1×10L" },
  @{ fn = "pack";  in = 10.000000000000002;   exp = "1×10L" },
  @{ fn = "pack";  in = 10.01;                exp = "1×10L" },
  @{ fn = "pack";  in = 10.06;                exp = "1×10L + 1×1L" },
  @{ fn = "pack";  in = 20.0;                 exp = "1×20L" },
  @{ fn = "pack";  in = 20.01;                exp = "1×20L" },
  @{ fn = "pack";  in = 26.0;                 exp = "1×20L + 1×4L + 2×1L" },
  @{ fn = "putty"; in = 0.0;                  exp = "Not needed (repaint)" },
  @{ fn = "putty"; in = 34.4;                 exp = "1×40kg" },
  @{ fn = "putty"; in = 40.0;                 exp = "1×40kg" },
  @{ fn = "putty"; in = 40.01;                exp = "1×40kg" },
  @{ fn = "putty"; in = 40.06;                exp = "1×40kg + 1×5kg" },
  @{ fn = "putty"; in = 88.0;                 exp = "2×40kg + 1×20kg" }
)

$fail = 0
foreach ($c in $cases) {
  $got = if ($c.fn -eq "pack") { Format-PackHint $c.in } else { Format-PuttyBags $c.in }
  if ($got -ne $c.exp) {
    Write-Host "FAIL [$($c.fn)] in=$($c.in) got='$got' exp='$($c.exp)'" -ForegroundColor Red
    $fail++
  } else {
    Write-Host "PASS [$($c.fn)] in=$($c.in) -> '$got'"
  }
}

# Verify the exact real-world float edge case: (400 * 2 / 220) * 1.1 = 4.000000000000001
$real400 = (400.0 * 2.0 / 220.0) * 1.1
Write-Host ("REAL CASE: (400*2/220)*1.1 raw={0} -> '{1}'" -f $real400, (Format-PackHint $real400))
if ((Format-PackHint $real400) -ne "1×4L") { $fail++ }

# Verify real-world 1000 sq ft case: (1000 * 2 / 220) * 1.1 = 10.000000000000002
$real1000 = (1000.0 * 2.0 / 220.0) * 1.1
Write-Host ("REAL CASE: (1000*2/220)*1.1 raw={0} -> '{1}'" -f $real1000, (Format-PackHint $real1000))
if ((Format-PackHint $real1000) -ne "1×10L") { $fail++ }

if ($fail -gt 0) {
  Write-Host "FAILED: $fail check(s)" -ForegroundColor Red
  exit 1
}
Write-Host "ALL $($cases.Count + 2) BOUNDARY CHECKS PASSED!" -ForegroundColor Green
