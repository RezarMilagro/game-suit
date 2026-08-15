var tanya = true
while (tanya) {

    // menangkap pilihan player
    var p = prompt("Pilih : gajah, semut, orang")

    // menangkap pilihan komputer
    // membangkitkan bilangan random
    var comp = Math.random()

    if (comp < 0.34) {
        comp = "gajah"
    } else if (comp >= 0.34 && comp < 0.67) {
        comp = "semut"
    } else {
        comp = "orang"
    }
    console.log(comp)

    var hasil = ""
    // menentukan rules
    if (p == comp) {
        hasil = "SERI"
    } else if (p == "gajah") {
        // if (comp == "orang") {
        //     hasil = "Kamu Menang"
        // } else {
        //     hasil = "Kamu Kalah"
        // }
        hasil = (comp == "orang") ? "KAMU MENANG" : "KAMU KALAH"
    } else if (p == "semut") {
        // if (comp == "gajah") {
        //     hasil = "Kamu Menang"
        // } else {
        //     hasil = "Kamu Kalah"
        // }
        hasil = (comp == "gajah") ? "KAMU MENANG" : "KAMU KALAH"
    } else if (p == "orang") {
        // if (comp == "semut") {
        //     hasil = "Kamu Menang"
        // } else {
        //     hasil = "Kamu Kalah"
        // }
        hasil = (comp == "semut") ? "KAMU MENANG" : "KAMU KALAH"
    } else {
        alert("Di luara dari pilihan")
    }

    // tampilkan hasilnya
    // switch (p) {
    //     case "gajah":
    //         alert(hasil + "\n Pilihan Kamu : "+ p +"\n pilihan komputer : " + comp)
    //         break;
    //     case "semut":
    //         alert(hasil + "\n Pilihan Kamu : "+ p +"\n pilihan komputer : " + comp)
    //         break;
    //     case "orang":
    //         alert(hasil + "\n Pilihan Kamu : "+ p +"\n pilihan komputer : " + comp)
    //         break
    //     default:
    // }

    alert("Hasilnya : " + hasil + "\n Komputer Memilih : " + comp + "\n Kamu Memilih : " + p)

    tanya = confirm ("Mau Main lagi?")
}
alert("Terima Kasih")