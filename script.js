let quickOps = 0;
let mergeOps = 0;

// Generate data harga realistis
function generateData(n) {
  const hargaProduk = [
    25000, 30000, 35000, 40000, 45000, 50000, 60000, 75000, 100000, 125000,
    150000, 175000, 200000,
  ];

  let data = [];

  for (let i = 0; i < n; i++) {
    const index = Math.floor(Math.random() * hargaProduk.length);
    data.push(hargaProduk[index]);
  }

  return data;
}

// Generate berdasarkan skenario
function generateScenarioData(n, scenario) {
  let data = generateData(n);

  if (scenario === "best") {
    return data.sort((a, b) => a - b); // sudah terurut
  }

  if (scenario === "worst") {
    return data.sort((a, b) => b - a); // terbalik
  }

  return data; // average case
}

// QUICK SORT
function quickSort(arr) {
  if (arr.length <= 1) return arr;

  quickOps++;
  const pivot = arr[arr.length - 1];
  const left = [];
  const right = [];

  for (let i = 0; i < arr.length - 1; i++) {
    quickOps++;
    if (arr[i] < pivot) left.push(arr[i]);
    else right.push(arr[i]);
  }

  return [...quickSort(left), pivot, ...quickSort(right)];
}

// MERGE SORT
function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  mergeOps++;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  let result = [];
  let i = 0,
    j = 0;

  while (i < left.length && j < right.length) {
    mergeOps++;
    if (left[i] < right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
}

// MAIN RUN FUNCTION
function jalankan() {
  quickOps = 0;
  mergeOps = 0;

  const jumlah = parseInt(document.getElementById("jumlah").value);
  const scenario = document.getElementById("skenario").value;

  const data = generateScenarioData(jumlah, scenario);

  document.getElementById("before").innerText = data.join(", ");

  // QUICK SORT TEST
  const qsData = [...data];
  const qsStart = performance.now();
  const qsResult = quickSort(qsData);
  const qsEnd = performance.now();

  // MERGE SORT TEST
  const msData = [...data];
  const msStart = performance.now();
  const msResult = mergeSort(msData);
  const msEnd = performance.now();

  document.getElementById("qs-output").innerText = qsResult.join(", ");
  document.getElementById("qs-time").innerText =
    `Waktu: ${(qsEnd - qsStart).toFixed(4)} ms`;
  document.getElementById("qs-ops").innerText = `Operasi: ${quickOps}`;

  document.getElementById("ms-output").innerText = msResult.join(", ");
  document.getElementById("ms-time").innerText =
    `Waktu: ${(msEnd - msStart).toFixed(4)} ms`;
  document.getElementById("ms-ops").innerText = `Operasi: ${mergeOps}`;

  // KESIMPULAN OTOMATIS
  let kesimpulan = "";

  if (quickOps < mergeOps) {
    kesimpulan = "Quick Sort lebih efisien berdasarkan jumlah operasi.";
  } else if (mergeOps < quickOps) {
    kesimpulan = "Merge Sort lebih efisien berdasarkan jumlah operasi.";
  } else {
    kesimpulan = "Kedua algoritma memiliki performa yang relatif seimbang.";
  }

  document.getElementById("kesimpulan").innerText = kesimpulan;
}
