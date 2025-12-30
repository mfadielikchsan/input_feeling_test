import { createClient } from "https://esm.sh/@supabase/supabase-js";

const supabase = createClient(
  "https://eysofbxczoaesihxpelb.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV5c29mYnhjem9hZXNpaHhwZWxiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMwNjM4MjIsImV4cCI6MjA3ODYzOTgyMn0.X4Nec16yXjcrQtpUzAlkwJDgQKHKz8lqU4WF7kjp2KU"
);

const form = document.getElementById("myForm");
const typeSelect = document.getElementById("type");
const nameInput = document.getElementById("name");

// Dunlop
const ds = document.getElementById("ds");
const dc = document.getElementById("dc");
const dn = document.getElementById("dn");

// Kompetitor
const ks = document.getElementById("ks");
const kc = document.getElementById("kc");
const kn = document.getElementById("kn");

// Group
const stabilityGroup = document.querySelectorAll(".stability");
const comfortGroup = document.querySelectorAll(".comfort");
const noiseGroup = document.querySelectorAll(".noise");

/* ===== TYPE LOGIC ===== */
typeSelect.addEventListener("change", () => {
  const type = typeSelect.value;

  // reset
  [...stabilityGroup, ...comfortGroup, ...noiseGroup].forEach(g => g.style.display = "none");
  [ds, dc, dn, ks, kc, kn].forEach(i => i.required = false);

  if (type === "Zenix") {
    stabilityGroup.forEach(g => g.style.display = "block");
    ds.required = true;
    ks.required = true;
  }

  if (type === "M6") {
    comfortGroup.forEach(g => g.style.display = "block");
    noiseGroup.forEach(g => g.style.display = "block");
    dc.required = dn.required = true;
    kc.required = kn.required = true;
  }
});

/* ===== SUBMIT ===== */
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!typeSelect.value) {
    Swal.fire("Error", "Silakan pilih type.", "error");
    return;
  }

  if (!nameInput.value.trim()) {
    Swal.fire("Error", "Silakan masukkan nama.", "error");
    return;
  }

  const inputs = [ds, dc, dn, ks, kc, kn].filter(i => i.required);

  for (let i of inputs) {
    if (i.value === "" || i.value < 0 || i.value > 100) {
      Swal.fire("Error", "Nilai harus antara 0 hingga 100.", "error");
      return;
    }
  }

  const confirm = await Swal.fire({
    title: "Apakah data sudah benar?",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Ya, kirim",
    cancelButtonText: "Batal"
  });

  if (!confirm.isConfirmed) return;

  const data = {
    name: nameInput.value.trim(),
    type: typeSelect.value,

    dunlop_stability: ds.value ? Number(ds.value) : null,
    dunlop_comfort: dc.value ? Number(dc.value) : null,
    dunlop_noise: dn.value ? Number(dn.value) : null,

    komp_stability: ks.value ? Number(ks.value) : null,
    komp_comfort: kc.value ? Number(kc.value) : null,
    komp_noise: kn.value ? Number(kn.value) : null
  };

  const { error } = await supabase
    .from("responses")
    .insert([data]);

  if (error) {
    Swal.fire("Gagal", error.message, "error");
  } else {
    const selectedType = typeSelect.value;
    form.reset(); 
    typeSelect.value = selectedType;
    typeSelect.dispatchEvent(new Event("change"));
    Swal.fire("Berhasil!", "Terima kasih, data berhasil dikirim!", "success");
  }
});
