let r1_status = [false, false, false];
let r1_index = 0;
let r1_semuaStatus = false;

function r1_satuPersatu() {
  const lampu = document.getElementById("r1_l" + (r1_index + 1));

  r1_status[r1_index] = !r1_status[r1_index];
  lampu.src = r1_status[r1_index] ? "img/on.jpeg" : "img/off.jpeg";

  r1_index++;
  if (r1_index > 2) r1_index = 0;
}

function r1_semua() {
  r1_semuaStatus = !r1_semuaStatus;

  for (let i = 0; i < 3; i++) {
    r1_status[i] = r1_semuaStatus;
    document.getElementById("r1_l" + (i + 1)).src = r1_semuaStatus
      ? "img/on.jpeg"
      : "img/off.jpeg";
  }
}

let r2_status = [false, false, false, false];
let r2_index = 0;
let r2_semuaStatus = false;

function r2_satuPersatu() {
  const ids = ["r2_a", "r2_b", "r2_c", "r2_d"];

  r2_status[r2_index] = !r2_status[r2_index];
  document.getElementById(ids[r2_index]).src = r2_status[r2_index]
    ? "img/on.jpeg"
    : "img/off.jpeg";

  r2_index++;
  if (r2_index > 3) r2_index = 0;
}

function r2_semua() {
  r2_semuaStatus = !r2_semuaStatus;

  const ids = ["r2_a", "r2_b", "r2_c", "r2_d"];

  for (let i = 0; i < 4; i++) {
    r2_status[i] = r2_semuaStatus;
    document.getElementById(ids[i]).src = r2_semuaStatus
      ? "img/on.jpeg"
      : "img/off.jpeg";
  }
}

let r2_stateKelompok = 0;
function r2_kelompok() {
  const ids = ["r2_a", "r2_b", "r2_c", "r2_d"];

  if (r2_stateKelompok === 0) {
    for (let i = 0; i < 4; i++) {
      r2_status[i] = false;
      document.getElementById(ids[i]).src = "img/off.jpeg";
    }
  } else if (r2_stateKelompok === 1) {
    for (let i = 0; i < 2; i++) {
      r2_status[i] = true;
      document.getElementById(ids[i]).src = "img/on.jpeg";
    }
    for (let i = 2; i < 4; i++) {
      r2_status[i] = false;
      document.getElementById(ids[i]).src = "img/off.jpeg";
    }
  } else if (r2_stateKelompok === 2) {
    for (let i = 0; i < 2; i++) {
      r2_status[i] = false;
      document.getElementById(ids[i]).src = "img/off.jpeg";
    }
    for (let i = 2; i < 4; i++) {
      r2_status[i] = true;
      document.getElementById(ids[i]).src = "img/on.jpeg";
    }
  }

  r2_stateKelompok++;
  if (r2_stateKelompok > 2) {
    r2_stateKelompok = 0;
  }
}
