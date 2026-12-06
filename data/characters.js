// Danh sách nhân vật ứng viên & đồ họa sân khấu Pixel Art (SVG crispEdges)
// Tối ưu khung nhìn gọn cho màn hình điện thoại, kết hợp trực tiếp với bong bóng đang nói phía trên Nhà tuyển dụng.

window.CHARACTERS_DATA = {
  candidates: [
    {
      id: "thanh-lich",
      name: "Thanh Lịch",
      roleTag: "Chuyên nghiệp · Tỉ mỉ",
      accent: "#52B788",
      avatarSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges">
        <rect width="32" height="32" fill="#D8F3DC"/>
        <rect x="2" y="2" width="28" height="28" fill="#E9F7EF"/>
        <rect x="20" y="7" width="6" height="7" fill="#1E293B"/>
        <rect x="9" y="6" width="13" height="6" fill="#1E293B"/>
        <rect x="8" y="9" width="3" height="8" fill="#1E293B"/>
        <rect x="20" y="9" width="3" height="7" fill="#1E293B"/>
        <rect x="10" y="10" width="11" height="10" fill="#FFE5D0"/>
        <rect x="10" y="18" width="11" height="2" fill="#F3CBB0"/>
        <rect x="12" y="13" width="2" height="2" fill="#1E293B"/>
        <rect x="17" y="13" width="2" height="2" fill="#1E293B"/>
        <rect x="11" y="15" width="2" height="1" fill="#F4A261"/>
        <rect x="18" y="15" width="2" height="1" fill="#F4A261"/>
        <rect x="14" y="17" width="3" height="1" fill="#C85A5A"/>
        <rect x="14" y="20" width="4" height="2" fill="#F3CBB0"/>
        <rect x="7" y="22" width="18" height="10" fill="#FFFFFF"/>
        <rect x="7" y="22" width="2" height="10" fill="#D8E6DF"/>
        <rect x="23" y="22" width="2" height="10" fill="#D8E6DF"/>
        <rect x="12" y="22" width="3" height="3" fill="#B7E4C7"/>
        <rect x="17" y="22" width="3" height="3" fill="#B7E4C7"/>
        <rect x="15" y="23" width="2" height="6" fill="#2D6A4F"/>
      </svg>`,
      stageBody: {
        hairMain: "#1E293B",
        hairHighlight: "#334155",
        hairStyle: "bun",
        shirtMain: "#FFFFFF",
        shirtShade: "#DCEAE3",
        collarColor: "#95D5B2",
        skirtOrPants: "#1E2F29",
        accessory: "earring"
      }
    },
    {
      id: "cong-nghe",
      name: "Công Nghệ",
      roleTag: "Logic · Hiện đại",
      accent: "#40916C",
      avatarSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges">
        <rect width="32" height="32" fill="#D8F3DC"/>
        <rect x="2" y="2" width="28" height="28" fill="#E9F7EF"/>
        <rect x="9" y="5" width="14" height="5" fill="#22333B"/>
        <rect x="8" y="8" width="16" height="4" fill="#22333B"/>
        <rect x="8" y="11" width="2" height="5" fill="#22333B"/>
        <rect x="22" y="11" width="2" height="5" fill="#22333B"/>
        <rect x="10" y="10" width="12" height="10" fill="#FCE1CB"/>
        <rect x="10" y="12" width="5" height="4" fill="#1B4332"/>
        <rect x="11" y="13" width="3" height="2" fill="#B7E4C7"/>
        <rect x="17" y="12" width="5" height="4" fill="#1B4332"/>
        <rect x="18" y="13" width="3" height="2" fill="#B7E4C7"/>
        <rect x="15" y="13" width="2" height="1" fill="#1B4332"/>
        <rect x="14" y="17" width="4" height="1" fill="#9E5A4A"/>
        <rect x="14" y="20" width="4" height="2" fill="#ECC7AC"/>
        <rect x="6" y="22" width="20" height="10" fill="#2D6A4F"/>
        <rect x="13" y="22" width="6" height="10" fill="#FFFDF7"/>
        <rect x="10" y="21" width="3" height="3" fill="#52B788"/>
        <rect x="19" y="21" width="3" height="3" fill="#52B788"/>
      </svg>`,
      stageBody: {
        hairMain: "#22333B",
        hairHighlight: "#3D5A68",
        hairStyle: "short",
        shirtMain: "#2D6A4F",
        shirtShade: "#1B4332",
        collarColor: "#FFFDF7",
        skirtOrPants: "#1E293B",
        accessory: "headphones"
      }
    },
    {
      id: "sang-tao",
      name: "Sáng Tạo",
      roleTag: "Linh hoạt · Ý tưởng",
      accent: "#74C69D",
      avatarSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges">
        <rect width="32" height="32" fill="#D8F3DC"/>
        <rect x="2" y="2" width="28" height="28" fill="#E9F7EF"/>
        <rect x="9" y="4" width="14" height="4" fill="#2D6A4F"/>
        <rect x="7" y="6" width="16" height="3" fill="#40916C"/>
        <rect x="15" y="3" width="2" height="1" fill="#1B4332"/>
        <rect x="8" y="9" width="16" height="10" fill="#4A342E"/>
        <rect x="10" y="10" width="12" height="10" fill="#FFE5D0"/>
        <rect x="12" y="13" width="2" height="2" fill="#1E293B"/>
        <rect x="18" y="13" width="2" height="2" fill="#1E293B"/>
        <rect x="11" y="15" width="2" height="1" fill="#F4A261"/>
        <rect x="19" y="15" width="2" height="1" fill="#F4A261"/>
        <rect x="14" y="17" width="4" height="1" fill="#D16666"/>
        <rect x="14" y="20" width="4" height="2" fill="#F0C9AE"/>
        <rect x="7" y="22" width="18" height="10" fill="#FFF3D6"/>
        <rect x="12" y="22" width="8" height="4" fill="#74C69D"/>
        <rect x="15" y="26" width="2" height="6" fill="#52B788"/>
      </svg>`,
      stageBody: {
        hairMain: "#4A342E",
        hairHighlight: "#6B4C43",
        hairStyle: "bobBeret",
        shirtMain: "#FFF3D6",
        shirtShade: "#E9D8B4",
        collarColor: "#74C69D",
        skirtOrPants: "#264653",
        accessory: "beret"
      }
    },
    {
      id: "diem-tinh",
      name: "Điềm Tĩnh",
      roleTag: "Bản lĩnh · Chắc chắn",
      accent: "#2D6A4F",
      avatarSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges">
        <rect width="32" height="32" fill="#D8F3DC"/>
        <rect x="2" y="2" width="28" height="28" fill="#E9F7EF"/>
        <rect x="9" y="6" width="14" height="5" fill="#1B2622"/>
        <rect x="9" y="10" width="2" height="5" fill="#1B2622"/>
        <rect x="21" y="10" width="2" height="5" fill="#1B2622"/>
        <rect x="13" y="6" width="2" height="2" fill="#344E41"/>
        <rect x="11" y="10" width="10" height="10" fill="#F9DCC4"/>
        <rect x="12" y="13" width="2" height="2" fill="#1B2622"/>
        <rect x="18" y="13" width="2" height="2" fill="#1B2622"/>
        <rect x="14" y="17" width="4" height="1" fill="#8C5346"/>
        <rect x="14" y="20" width="4" height="2" fill="#E5C1A7"/>
        <rect x="6" y="22" width="20" height="10" fill="#3A6B5C"/>
        <rect x="13" y="22" width="6" height="8" fill="#FFFFFF"/>
        <rect x="15" y="23" width="2" height="7" fill="#E76F51"/>
      </svg>`,
      stageBody: {
        hairMain: "#1B2622",
        hairHighlight: "#344E41",
        hairStyle: "parted",
        shirtMain: "#3A6B5C",
        shirtShade: "#284D42",
        collarColor: "#E76F51",
        skirtOrPants: "#1B2622",
        accessory: "badge"
      }
    }
  ],

  // Khung cảnh nhân vật gọn chiều dọc (viewBox="24 38 372 160") để khớp ngay dưới đuôi bong bóng câu hỏi trên điện thoại
  buildStageSvg(candidate) {
    const c = (candidate && candidate.stageBody) || this.candidates[0].stageBody;

    let hairSvg = "";
    if (c.hairStyle === "bun") {
      hairSvg = `
        <rect x="256" y="54" width="30" height="24" fill="${c.hairMain}"/>
        <rect x="260" y="50" width="22" height="6" fill="${c.hairMain}"/>
        <rect x="284" y="60" width="12" height="14" fill="${c.hairMain}"/>
        <rect x="286" y="62" width="8" height="8" fill="${c.hairHighlight}"/>
        <rect x="282" y="64" width="3" height="8" fill="#74C69D"/>
      `;
    } else if (c.hairStyle === "short") {
      hairSvg = `
        <rect x="255" y="52" width="31" height="22" fill="${c.hairMain}"/>
        <rect x="259" y="49" width="24" height="5" fill="${c.hairMain}"/>
        <rect x="264" y="53" width="12" height="4" fill="${c.hairHighlight}"/>
        <rect x="262" y="74" width="22" height="6" fill="${c.hairMain}"/>
      `;
    } else if (c.hairStyle === "bobBeret") {
      hairSvg = `
        <rect x="255" y="56" width="33" height="28" fill="${c.hairMain}"/>
        <rect x="264" y="60" width="14" height="18" fill="${c.hairHighlight}"/>
        <rect x="254" y="47" width="32" height="9" fill="#2D6A4F"/>
        <rect x="258" y="44" width="24" height="5" fill="#52B788"/>
        <rect x="269" y="41" width="4" height="3" fill="#1B4332"/>
      `;
    } else {
      hairSvg = `
        <rect x="256" y="52" width="30" height="22" fill="${c.hairMain}"/>
        <rect x="260" y="49" width="22" height="5" fill="${c.hairMain}"/>
        <rect x="268" y="52" width="10" height="5" fill="${c.hairHighlight}"/>
      `;
    }

    const accessorySvg =
      c.accessory === "headphones"
        ? `<rect x="259" y="84" width="24" height="5" fill="#52B788"/><rect x="256" y="83" width="5" height="7" fill="#1B4332"/>`
        : c.accessory === "earring"
        ? `<rect x="258" y="75" width="2" height="3" fill="#F4A261"/>`
        : "";

    return `<svg class="pixel-stage-svg" xmlns="http://www.w3.org/2000/svg" viewBox="24 38 372 160" shape-rendering="crispEdges" role="img" aria-label="Phòng phỏng vấn Pixel Art">
      <!-- Nền vòm xanh pastel kết nối mượt với phần bong bóng thoại phía trên -->
      <rect x="24" y="38" width="372" height="160" fill="#EDF9F1"/>
      <rect x="84" y="38" width="252" height="146" fill="#D8F3DC"/>
      <rect x="68" y="52" width="284" height="124" fill="#E3F7E7"/>

      <!-- Khung cửa sổ kính văn phòng -->
      <g class="bg-window">
        <rect x="44" y="74" width="332" height="2" fill="#2D6A4F"/>
        <rect x="44" y="126" width="332" height="2" fill="#2D6A4F"/>
        <rect x="122" y="38" width="2" height="122" fill="#2D6A4F"/>
        <rect x="210" y="38" width="2" height="122" fill="#2D6A4F"/>
        <rect x="298" y="38" width="2" height="122" fill="#2D6A4F"/>
        <rect x="144" y="50" width="16" height="2" fill="#95D5B2"/>
        <rect x="150" y="46" width="16" height="2" fill="#95D5B2"/>
        <rect x="316" y="54" width="16" height="2" fill="#95D5B2"/>
        <rect x="322" y="50" width="16" height="2" fill="#95D5B2"/>
      </g>

      <!-- Đồng hồ treo tường góc phải -->
      <g class="wall-clock">
        <rect x="346" y="46" width="22" height="22" fill="#1B4332"/>
        <rect x="348" y="48" width="18" height="18" fill="#FFFDF7"/>
        <rect x="356" y="51" width="2" height="7" fill="#1B4332"/>
        <rect x="356" y="56" width="5" height="2" fill="#E76F51"/>
      </g>

      <!-- Sàn phòng -->
      <rect x="28" y="191" width="364" height="3" fill="#1E2F29"/>
      <rect x="42" y="194" width="336" height="2" fill="#B7E4C7"/>

      <!-- Ghế xoay của Nhà tuyển dụng -->
      <g class="interviewer-chair">
        <rect x="158" y="64" width="76" height="58" fill="#1E2F29"/>
        <rect x="162" y="60" width="68" height="6" fill="#1E2F29"/>
        <rect x="164" y="66" width="64" height="50" fill="#283E36"/>
        <rect x="193" y="176" width="6" height="12" fill="#1E2F29"/>
        <rect x="164" y="185" width="64" height="4" fill="#1E2F29"/>
        <rect x="162" y="189" width="5" height="3" fill="#1E2F29"/>
        <rect x="194" y="189" width="5" height="3" fill="#1E2F29"/>
        <rect x="225" y="189" width="5" height="3" fill="#1E2F29"/>
        <rect x="171" y="176" width="18" height="15" fill="#283E36"/>
        <rect x="169" y="186" width="22" height="5" fill="#141F1B"/>
        <rect x="203" y="176" width="18" height="15" fill="#283E36"/>
        <rect x="201" y="186" width="22" height="5" fill="#141F1B"/>
      </g>

      <!-- NHÀ TUYỂN DỤNG -->
      <g class="interviewer-group">
        <rect x="152" y="88" width="88" height="34" fill="#1B3B2B"/>
        <rect x="154" y="90" width="84" height="32" fill="#6FCF97"/>
        <rect x="154" y="90" width="8" height="32" fill="#52B788"/>
        <rect x="230" y="90" width="8" height="32" fill="#52B788"/>
        <rect x="184" y="88" width="24" height="28" fill="#FFFDF7"/>
        <rect x="193" y="92" width="6" height="4" fill="#1E2F29"/>
        <rect x="194" y="96" width="4" height="18" fill="#1E2F29"/>
        <rect x="178" y="90" width="6" height="16" fill="#40916C"/>
        <rect x="208" y="90" width="6" height="16" fill="#40916C"/>

        <rect x="188" y="80" width="16" height="10" fill="#F6D5BE"/>
        <rect x="188" y="80" width="16" height="3" fill="#E0B699"/>
        <rect x="175" y="63" width="4" height="8" fill="#F6D5BE"/>
        <rect x="213" y="63" width="4" height="8" fill="#F6D5BE"/>
        <rect x="178" y="50" width="36" height="31" fill="#1B3B2B"/>
        <rect x="180" y="52" width="32" height="27" fill="#FFF0E5"/>
        <rect x="180" y="75" width="32" height="4" fill="#F2D3BC"/>
        <rect x="178" y="44" width="36" height="9" fill="#1E2F29"/>
        <rect x="182" y="42" width="28" height="4" fill="#1E2F29"/>
        <rect x="178" y="52" width="4" height="10" fill="#1E2F29"/>
        <rect x="210" y="52" width="4" height="8" fill="#1E2F29"/>
        <rect x="188" y="45" width="12" height="3" fill="#344E41"/>

        <rect x="182" y="59" width="12" height="8" fill="#1E2F29"/>
        <rect x="184" y="61" width="8" height="4" fill="#E8F8EE"/>
        <rect x="198" y="59" width="12" height="8" fill="#1E2F29"/>
        <rect x="200" y="61" width="8" height="4" fill="#E8F8EE"/>
        <rect x="194" y="61" width="4" height="2" fill="#1E2F29"/>

        <g class="ix-brows">
          <rect class="brow-left" x="183" y="56" width="10" height="2" fill="#1E2F29"/>
          <rect class="brow-right" x="199" y="56" width="10" height="2" fill="#1E2F29"/>
        </g>

        <g class="ix-eyes">
          <rect x="187" y="62" width="3" height="3" fill="#1E2F29"/>
          <rect x="203" y="62" width="3" height="3" fill="#1E2F29"/>
        </g>
        <g class="ix-eyes-happy">
          <rect x="185" y="62" width="6" height="2" fill="#1E2F29"/>
          <rect x="201" y="62" width="6" height="2" fill="#1E2F29"/>
        </g>

        <rect x="195" y="66" width="2" height="4" fill="#D5A88F"/>

        <g class="ix-mouth ix-mouth-neutral">
          <rect x="191" y="72" width="9" height="2" fill="#1E2F29"/>
          <rect x="189" y="71" width="2" height="2" fill="#1E2F29"/>
        </g>
        <g class="ix-mouth ix-mouth-talk">
          <rect x="191" y="71" width="9" height="4" fill="#1E2F29"/>
          <rect x="193" y="73" width="5" height="2" fill="#E76F51"/>
        </g>
        <g class="ix-mouth ix-mouth-happy">
          <rect x="190" y="72" width="11" height="3" fill="#1E2F29"/>
          <rect x="188" y="70" width="2" height="2" fill="#1E2F29"/>
          <rect x="201" y="70" width="2" height="2" fill="#1E2F29"/>
        </g>
        <g class="ix-mouth ix-mouth-thinking">
          <rect x="193" y="72" width="6" height="2" fill="#1E2F29"/>
        </g>
        <g class="ix-mouth ix-mouth-serious">
          <rect x="190" y="73" width="11" height="2" fill="#1E2F29"/>
          <rect x="189" y="74" width="2" height="2" fill="#1E2F29"/>
          <rect x="200" y="74" width="2" height="2" fill="#1E2F29"/>
        </g>

        <!-- Tia sóng âm nhỏ cạnh miệng khi Nhà tuyển dụng đang nói -->
        <g class="ix-voice-sparks">
          <rect class="spark-1" x="220" y="67" width="4" height="2" fill="#2D6A4F"/>
          <rect class="spark-2" x="223" y="62" width="5" height="2" fill="#1B4332"/>
          <rect class="spark-3" x="223" y="72" width="5" height="2" fill="#1B4332"/>
        </g>

        <!-- Huy hiệu cảm xúc nhỏ bật lên cạnh Nhà tuyển dụng sau khi chọn -->
        <g class="bubble-icon bubble-happy">
          <rect x="222" y="48" width="16" height="16" fill="#1E2F29"/>
          <rect x="224" y="50" width="12" height="12" fill="#6FCF97"/>
          <rect x="229" y="52" width="2" height="8" fill="#FFFDF7"/>
          <rect x="226" y="55" width="8" height="2" fill="#FFFDF7"/>
        </g>
        <g class="bubble-icon bubble-thinking">
          <rect x="222" y="48" width="16" height="16" fill="#1E2F29"/>
          <rect x="224" y="50" width="12" height="12" fill="#F6BD60"/>
          <rect x="226" y="55" width="8" height="2" fill="#1E2F29"/>
        </g>
        <g class="bubble-icon bubble-serious">
          <rect x="222" y="48" width="16" height="16" fill="#1E2F29"/>
          <rect x="224" y="50" width="12" height="12" fill="#F28482"/>
          <rect x="229" y="52" width="2" height="5" fill="#1E2F29"/>
          <rect x="229" y="58" width="2" height="2" fill="#1E2F29"/>
        </g>

        <rect x="154" y="108" width="34" height="14" fill="#6FCF97"/>
        <rect x="204" y="108" width="34" height="14" fill="#6FCF97"/>
        <rect x="184" y="108" width="24" height="13" fill="#1B3B2B"/>
        <rect x="186" y="110" width="20" height="9" fill="#FFF0E5"/>
        <rect x="188" y="112" width="16" height="2" fill="#E0B699"/>
        <rect x="188" y="115" width="16" height="2" fill="#E0B699"/>
      </g>

      <!-- BÀN PHỎNG VẤN -->
      <g class="interview-desk">
        <rect x="100" y="112" width="38" height="10" fill="#1E2F29"/>
        <rect x="104" y="113" width="32" height="8" fill="#FFFDF7"/>
        <rect x="109" y="116" width="22" height="2" fill="#2D6A4F"/>
        <rect x="314" y="111" width="11" height="11" fill="#2D6A4F"/>
        <rect x="316" y="113" width="7" height="7" fill="#95D5B2"/>
        <rect x="325" y="114" width="3" height="5" fill="#2D6A4F"/>

        <rect x="78" y="121" width="276" height="6" fill="#1E2F29"/>
        <rect x="80" y="123" width="272" height="3" fill="#FFFDF7"/>
        <rect x="86" y="127" width="260" height="50" fill="#1E2F29"/>
        <rect x="88" y="129" width="256" height="4" fill="#344E41"/>
        <rect x="88" y="133" width="256" height="42" fill="#7D8F88"/>
        <rect x="88" y="168" width="256" height="7" fill="#667871"/>
        <rect x="92" y="177" width="8" height="14" fill="#52635D"/>
        <rect x="332" y="177" width="8" height="14" fill="#52635D"/>
      </g>

      <!-- CÂY XANH TRONG CHẬU -->
      <g class="office-plant">
        <rect x="56" y="66" width="12" height="86" fill="#52B788"/>
        <rect x="58" y="58" width="8" height="10" fill="#74C69D"/>
        <rect x="44" y="88" width="12" height="66" fill="#95D5B2"/>
        <rect x="46" y="80" width="8" height="10" fill="#B7E4C7"/>
        <rect x="68" y="94" width="12" height="60" fill="#40916C"/>
        <rect x="70" y="86" width="8" height="10" fill="#52B788"/>
        <rect x="38" y="118" width="10" height="38" fill="#74C69D"/>
        <rect x="76" y="120" width="10" height="36" fill="#95D5B2"/>
        <rect x="61" y="72" width="2" height="80" fill="#1E2F29"/>
        <rect x="50" y="102" width="2" height="52" fill="#1E2F29"/>
        <rect x="73" y="106" width="2" height="48" fill="#1E2F29"/>
        <rect x="44" y="154" width="38" height="37" fill="#1E2F29"/>
        <rect x="46" y="156" width="34" height="5" fill="#344E41"/>
        <rect x="42" y="152" width="42" height="4" fill="#1E2F29"/>
      </g>

      <!-- ỨNG VIÊN NGỒI ĐỐI DIỆN -->
      <g class="candidate-group">
        <rect x="247" y="148" width="12" height="34" fill="#FFE5D0"/>
        <rect x="262" y="150" width="11" height="32" fill="#F3CBB0"/>
        <rect x="242" y="180" width="18" height="11" fill="#1E2F29"/>
        <rect x="259" y="180" width="16" height="11" fill="#283E36"/>

        <g class="candidate-torso">
          <rect x="246" y="130" width="44" height="22" fill="${c.skirtOrPants}"/>
          <rect x="244" y="88" width="52" height="44" fill="#1E2F29"/>
          <rect x="246" y="90" width="48" height="40" fill="${c.shirtMain}"/>
          <rect x="246" y="90" width="8" height="40" fill="${c.shirtShade}"/>
          <rect x="286" y="94" width="8" height="34" fill="${c.shirtShade}"/>
          <rect x="256" y="86" width="26" height="5" fill="${c.collarColor}"/>
          ${accessorySvg}

          <rect x="254" y="60" width="24" height="22" fill="#FFE5D0"/>
          <rect x="251" y="67" width="4" height="4" fill="#FFE5D0"/>
          <rect x="258" y="80" width="16" height="6" fill="#F3CBB0"/>
          ${hairSvg}

          <g class="cand-sweat">
            <rect x="246" y="56" width="4" height="6" fill="#4EA8DE"/>
            <rect x="247" y="54" width="2" height="2" fill="#90E0EF"/>
          </g>
        </g>

        <g class="candidate-chair">
          <rect x="246" y="152" width="5" height="39" fill="#1E2F29"/>
          <rect x="247" y="152" width="3" height="38" fill="#FFFDF7"/>
          <rect x="266" y="152" width="5" height="39" fill="#1E2F29"/>
          <rect x="267" y="152" width="3" height="38" fill="#FFFDF7"/>
          <rect x="288" y="152" width="5" height="39" fill="#1E2F29"/>
          <rect x="289" y="152" width="3" height="38" fill="#FFFDF7"/>
          <rect x="242" y="146" width="54" height="7" fill="#1E2F29"/>
          <rect x="244" y="148" width="50" height="3" fill="#74C69D"/>
          <rect x="256" y="102" width="38" height="46" fill="#1E2F29"/>
          <rect x="258" y="104" width="34" height="42" fill="#6FCF97"/>
          <rect x="258" y="104" width="5" height="42" fill="#52B788"/>
        </g>
      </g>
    </svg>`;
  }
};
