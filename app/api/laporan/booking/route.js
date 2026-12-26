
import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";

// PDF dibuat menggunakan Node.js di server
export const runtime = "nodejs";

// [BAGIAN 1: FORMAT TANGGAL DAN JAM]
function formatTanggal(tanggal) {
  return (
    new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZone: "Asia/Jakarta",
    }).format(new Date(tanggal)) + " WIB"
  );
}

// [BAGIAN 2: RAPIKAN TEKS]
function rapikanTeks(nilai) {
  return (
    String(nilai ?? "-")
      .replace(/[\u0000-\u001F\u007F]/g, " ")
      .replace(/\s+/g, " ")
      .trim() || "-"
  );
}

// [BAGIAN 3: FORMAT STATUS BOOKING]
function formatStatus(status) {
  const daftarStatus = {
    MENUNGGU: "Menunggu",
    DISETUJUI: "Disetujui",
    DITOLAK: "Ditolak",
  };

  return daftarStatus[status] ?? rapikanTeks(status);
}

// [BAGIAN 4: ENDPOINT GET LAPORAN PDF]
export async function GET() {
  // Wajib admin sebelum mengakses data booking
  await requireAdmin();

  try {
    // [BAGIAN 5: AMBIL DATA BOOKING DARI DATABASE]
    const daftar = await prisma.booking.findMany({
      orderBy: [
        { jadwal: "desc" },
        { id: "desc" },
      ],
      select: {
        id: true,
        jadwal: true,
        status: true,
        hewan: {
          select: {
            nama: true,
            user: {
              select: {
                name: true,
              },
            },
          },
        },
        layanan: {
          select: {
            nama: true,
          },
        },
      },
    });

    // [BAGIAN 6: HITUNG RINGKASAN BOOKING]
    const total = daftar.length;

    const menunggu = daftar.filter(
      (b) => b.status === "MENUNGGU"
    ).length;

    const disetujui = daftar.filter(
      (b) => b.status === "DISETUJUI"
    ).length;

    const ditolak = daftar.filter(
      (b) => b.status === "DITOLAK"
    ).length;

    // [BAGIAN 7: BUAT DOKUMEN PDF]
    const doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
    });

    const lebarHalaman =
      doc.internal.pageSize.getWidth();

    const tinggiHalaman =
      doc.internal.pageSize.getHeight();

    doc.setProperties({
      title: "Laporan Booking Anabulia",
      author: "Anabulia - PetCare",
      subject: "Laporan seluruh booking layanan",
    });

    // [BAGIAN 8: JUDUL LAPORAN]
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(45, 50, 190);

    doc.text("ANABULIA - PETCARE", 14, 16);

    doc.setFontSize(16);
    doc.setTextColor(30, 30, 60);

    doc.text("Laporan Booking Layanan", 14, 25);

    // Waktu pembuatan laporan
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(80, 80, 80);

    doc.text(
      `Dicetak pada: ${formatTanggal(new Date())}`,
      14,
      32
    );

    // Garis pemisah
    doc.setDrawColor(45, 50, 190);
    doc.setLineWidth(0.5);

    doc.line(14, 36, lebarHalaman - 14, 36);

    // [BAGIAN 9: RINGKASAN JUMLAH BOOKING]
    doc.setTextColor(30, 30, 60);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);

    doc.text(`Total booking: ${total}`, 14, 43);

    doc.setFont("helvetica", "normal");

    doc.text(
      `Menunggu: ${menunggu}   |   Disetujui: ${disetujui}   |   Ditolak: ${ditolak}`,
      14,
      49
    );

    // [BAGIAN 10: TABEL DATA BOOKING]
    if (daftar.length > 0) {
      autoTable(doc, {
        startY: 55,

        head: [
          [
            "No.",
            "ID Booking",
            "Pemilik",
            "Nama Hewan",
            "Layanan",
            "Jadwal",
            "Status",
          ],
        ],

        body: daftar.map((b, index) => [
          index + 1,
          b.id,
          rapikanTeks(b.hewan.user.name),
          rapikanTeks(b.hewan.nama),
          rapikanTeks(b.layanan.nama),
          formatTanggal(b.jadwal),
          formatStatus(b.status),
        ]),

        theme: "grid",

        showHead: "everyPage",

        margin: {
          top: 14,
          bottom: 18,
          left: 14,
          right: 14,
        },

        styles: {
          font: "helvetica",
          fontSize: 9,
          cellPadding: 3,
          overflow: "linebreak",
          valign: "middle",
          textColor: [30, 30, 60],
        },

        headStyles: {
          fillColor: [45, 50, 190],
          textColor: [255, 255, 255],
          fontStyle: "bold",
        },

        alternateRowStyles: {
          fillColor: [240, 245, 255],
        },

        columnStyles: {
          0: { halign: "center", cellWidth: 12 },
          1: { halign: "center", cellWidth: 22 },
          6: { halign: "center", cellWidth: 27 },
        },

        // Warna status booking
        didParseCell(data) {
          if (
            data.section === "body" &&
            data.column.index === 6
          ) {
            const status = data.cell.raw;

            if (status === "Menunggu") {
              data.cell.styles.textColor = [180, 120, 0];
            }

            if (status === "Disetujui") {
              data.cell.styles.textColor = [22, 163, 74];
            }

            if (status === "Ditolak") {
              data.cell.styles.textColor = [220, 38, 38];
            }

            data.cell.styles.fontStyle = "bold";
          }
        },
      });
    } else {
      // Jika belum ada booking, PDF tetap dapat diunduh
      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);

      doc.text("Belum ada data booking.", 14, 65);
    }

    // [BAGIAN 11: FOOTER DAN NOMOR HALAMAN]
    const jumlahHalaman = doc.getNumberOfPages();

    for (
      let halaman = 1;
      halaman <= jumlahHalaman;
      halaman++
    ) {
      doc.setPage(halaman);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(100, 100, 100);

      doc.text(
        "Anabulia - PetCare | Laporan Booking",
        14,
        tinggiHalaman - 8
      );

      doc.text(
        `Halaman ${halaman} dari ${jumlahHalaman}`,
        lebarHalaman - 14,
        tinggiHalaman - 8,
        { align: "right" }
      );
    }

    // [BAGIAN 12: KIRIM PDF KE BROWSER]
    const pdf = doc.output("arraybuffer");

    return new Response(pdf, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition":
          'attachment; filename="laporan-booking-anabulia.pdf"',
        "Cache-Control": "private, no-store, max-age=0",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Gagal membuat laporan PDF:", error);

    return Response.json(
      {
        error: "Gagal membuat laporan PDF. Silakan coba lagi.",
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
