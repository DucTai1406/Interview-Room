// Xuất ảnh PNG "Phiếu Kết Quả Phỏng Vấn" khổ dọc (760px) tối ưu xem và chia sẻ trên điện thoại

window.ExportCard = (() => {
  function drawPixelBox(ctx, x, y, w, h, fill, border = "#14241E", shadow = "#1B4332") {
    if (shadow) {
      ctx.fillStyle = shadow;
      ctx.fillRect(x + 5, y + 5, w, h);
    }
    ctx.fillStyle = border;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = fill;
    ctx.fillRect(x + 3, y + 3, w - 6, h - 6);
  }

  function fitSingleLine(ctx, text, maxWidth) {
    const clean = String(text || "").trim();
    if (ctx.measureText(clean).width <= maxWidth) return clean;
    let lo = 0;
    let hi = clean.length;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2);
      if (ctx.measureText(clean.slice(0, mid) + "…").width <= maxWidth) {
        lo = mid;
      } else {
        hi = mid - 1;
      }
    }
    return clean.slice(0, Math.max(1, lo)) + "…";
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 3) {
    const words = String(text || "").split(/\s+/);
    let line = "";
    let lineCount = 0;
    for (let i = 0; i < words.length; i++) {
      const testLine = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(testLine).width > maxWidth && line) {
        lineCount++;
        if (lineCount >= maxLines) {
          ctx.fillText(fitSingleLine(ctx, testLine, maxWidth), x, y);
          return y + lineHeight;
        }
        ctx.fillText(line, x, y);
        line = words[i];
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, x, y);
      y += lineHeight;
    }
    return y;
  }

  function loadSvgAsImage(svgMarkup) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgMarkup);
    });
  }

  function slugifyName(str) {
    return (
      String(str || "ung-vien")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/gi, "d")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "ung-vien"
    );
  }

  return {
    async downloadResultPng({ session, candidate, config, totalScore, maxScore, tierKey, tierInfo }) {
      if (document.fonts && document.fonts.ready) {
        try {
          await document.fonts.ready;
        } catch {}
      }

      const W = 760;
      const answers = session.answers || [];
      const rowStep = 46;
      const listStartY = 368;
      const H = listStartY + answers.length * rowStep + 76;

      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = false;

      // 1. Nền xanh pastel chấm pixel
      ctx.fillStyle = "#CBEAD6";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#B5DFC4";
      for (let py = 10; py < H; py += 20) {
        for (let px = 10; px < W; px += 20) {
          ctx.fillRect(px, py, 3, 3);
        }
      }

      // 2. Khung chính kem sáng
      drawPixelBox(ctx, 22, 20, W - 44, H - 44, "#FFFDF7", "#14241E", "#1B4332");
      ctx.strokeStyle = "#95D5B2";
      ctx.lineWidth = 3;
      ctx.strokeRect(34, 32, W - 68, H - 68);

      // 3. Thanh tiêu đề xanh đậm
      ctx.fillStyle = "#1B4332";
      ctx.fillRect(38, 36, W - 76, 56);
      ctx.fillStyle = "#6FCF97";
      ctx.fillRect(54, 56, 16, 16);

      ctx.fillStyle = "#FFFDF7";
      ctx.font = "700 21px 'Silkscreen', 'Pixelify Sans', 'Chakra Petch', sans-serif";
      ctx.fillText(config.title || "PHÒNG PHỎNG VẤN TUYỂN DỤNG", 80, 71);

      const dateStr = session.completedAt
        ? new Date(session.completedAt).toLocaleString("vi-VN")
        : new Date().toLocaleString("vi-VN");
      ctx.textAlign = "right";
      ctx.fillStyle = "#B7E4C7";
      ctx.font = "600 14px 'Chakra Petch', sans-serif";
      ctx.fillText(dateStr, W - 54, 70);
      ctx.textAlign = "left";

      // 4. Khối hồ sơ ứng viên & kết quả
      drawPixelBox(ctx, 44, 108, W - 88, 208, "#E9F7EF", "#14241E", null);

      drawPixelBox(ctx, 60, 124, 104, 104, "#D8F3DC", "#14241E", null);
      if (candidate && candidate.avatarSvg) {
        const avatarImg = await loadSvgAsImage(candidate.avatarSvg);
        if (avatarImg) {
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(avatarImg, 64, 128, 96, 96);
        }
      }

      ctx.fillStyle = "#2D6A4F";
      ctx.font = "700 14px 'Silkscreen', 'Pixelify Sans', sans-serif";
      ctx.fillText("HỒ SƠ ỨNG VIÊN", 180, 142);

      ctx.fillStyle = "#14241E";
      ctx.font = "700 26px 'Silkscreen', 'Pixelify Sans', 'Chakra Petch', sans-serif";
      ctx.fillText(fitSingleLine(ctx, session.playerName || "Ứng viên", 300), 180, 174);

      ctx.fillStyle = "#38574B";
      ctx.font = "600 15px 'Chakra Petch', sans-serif";
      const roleLabel = candidate ? `Hình tượng: ${candidate.name} (${candidate.roleTag})` : "";
      ctx.fillText(roleLabel, 180, 198);

      // Con dấu xếp loại & Điểm số góc phải
      const badgePalette =
        tierKey === "pass"
          ? { bg: "#6FCF97", fg: "#14241E" }
          : tierKey === "consider"
          ? { bg: "#F6BD60", fg: "#14241E" }
          : { bg: "#F28482", fg: "#14241E" };

      drawPixelBox(ctx, W - 246, 122, 186, 44, badgePalette.bg, "#14241E", "#1B4332");
      ctx.fillStyle = badgePalette.fg;
      ctx.font = "700 18px 'Silkscreen', 'Pixelify Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(tierInfo.badge, W - 153, 150);

      ctx.fillStyle = "#1B4332";
      ctx.font = "700 34px 'Chakra Petch', sans-serif";
      ctx.fillText(`${totalScore} / ${maxScore}`, W - 153, 204);

      const pct = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
      ctx.fillStyle = "#38574B";
      ctx.font = "700 14px 'Chakra Petch', sans-serif";
      ctx.fillText(`TỔNG ĐIỂM (${pct}%)`, W - 153, 224);
      ctx.textAlign = "left";

      // Nhận xét tổng kết bên dưới avatar
      ctx.fillStyle = "#1B4332";
      ctx.font = "600 15px 'Chakra Petch', sans-serif";
      wrapText(ctx, tierInfo.message, 60, 254, W - 120, 21, 2);

      // 5. Danh sách điểm từng câu (1 -> 15)
      ctx.fillStyle = "#1B4332";
      ctx.font = "700 18px 'Silkscreen', 'Pixelify Sans', sans-serif";
      ctx.fillText(`BẢNG ĐIỂM CHI TIẾT (${answers.length} CÂU)`, 44, 352);

      let rowY = listStartY;
      answers.forEach((ans, idx) => {
        drawPixelBox(
          ctx,
          44,
          rowY,
          W - 88,
          40,
          idx % 2 === 0 ? "#FFFDF7" : "#F3FAF6",
          "#2D6A4F",
          null
        );

        const qNum = String(idx + 1).padStart(2, "0");
        ctx.fillStyle = "#1B4332";
        ctx.font = "700 14px 'Silkscreen', 'Pixelify Sans', sans-serif";
        ctx.fillText(`Câu ${qNum}`, 58, rowY + 25);

        ctx.fillStyle = ans.timedOut ? "#C94440" : "#14241E";
        ctx.font = "600 14.5px 'Chakra Petch', sans-serif";
        const previewAns = ans.timedOut
          ? "Hết thời gian (Không chọn phương án)"
          : String(ans.chosenText || "");
        ctx.fillText(fitSingleLine(ctx, previewAns, W - 282), 134, rowY + 25);

        const chipBg =
          ans.score === 3 ? "#BCEAD0" : ans.score === 2 ? "#FFE8C2" : "#FAD4D2";
        drawPixelBox(ctx, W - 134, rowY + 6, 78, 28, chipBg, "#14241E", null);
        ctx.fillStyle = "#14241E";
        ctx.font = "700 13.5px 'Silkscreen', 'Pixelify Sans', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`${ans.score} điểm`, W - 95, rowY + 25);
        ctx.textAlign = "left";

        rowY += rowStep;
      });

      // 6. Chân trang chứng nhận
      ctx.fillStyle = "#38574B";
      ctx.font = "600 13.5px 'Chakra Petch', sans-serif";
      ctx.fillText("✔ Phiếu kết quả chính thức từ Phòng Phỏng Vấn Tuyển Dụng Pixel RPG", 44, H - 42);

      const dataUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `ket-qua-phong-van-${slugifyName(session.playerName)}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  };
})();
