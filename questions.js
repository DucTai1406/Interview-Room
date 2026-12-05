// ============================================================================
// FILE CẤU HÌNH 15 CÂU HỎI & ĐÁP ÁN PHỎNG VẤN (BẠN TỰ SỬA NỘI DUNG TẠI ĐÂY)
// ============================================================================
// Hướng dẫn nhanh:
// 1. Danh sách gồm 15 câu hỏi tình huống & hành vi thực tế.
//    Mỗi câu có 3 phương án đều lịch sự, hợp lý để người chơi phải cân nhắc kỹ:
//    - score: 3 (tối ưu & cân bằng nhất), 2 (tận tâm/an toàn nhưng chưa tối ưu), 1 (nhiệt tình/nhanh nhạy nhưng tiềm ẩn rủi ro).
//    - reaction: biểu cảm Nhà tuyển dụng sau khi chọn (KHÔNG lộ điểm):
//      + "happy"    : Khẽ gật đầu hài lòng
//      + "thinking" : Đăm chiêu ghi chú
//      + "serious"  : Nghiêm túc quan sát
// 2. Thứ tự 3 đáp án sẽ tự động xáo trộn ngẫu nhiên ở mỗi câu.
// 3. Hết 60 giây chưa chọn đáp án -> tự động tính 0 điểm.
// 4. DEV_ALLOW_REPLAY: để `false` khi đưa lên GitHub (mỗi trình duyệt chỉ thi 1 lần).
// ============================================================================

window.INTERVIEW_CONFIG = {
  title: "PHÒNG PHỎNG VẤN TUYỂN DỤNG",
  subtitle: "15 tình huống thực tế · Chọn cách xử lý gần nhất với phong cách của bạn",
  interviewerName: "Nhà tuyển dụng",
  timePerQuestion: 60,
  DEV_ALLOW_REPLAY: false,

  // Tổng điểm tối đa: 15 câu * 3 = 45 điểm
  // >= 75% (34/45đ) => ĐẬU | >= 55% (25/45đ) => CÂN NHẮC | Dưới 55% => TRƯỢT
  thresholds: {
    passPercent: 75,
    considerPercent: 55
  },

  // Lời quan sát sau mỗi câu (không tiết lộ điểm số)
  reactionLines: {
    happy: "Nhà tuyển dụng khẽ mỉm cười gật đầu và ghi nhanh vài dòng vào hồ sơ.",
    thinking: "Nhà tuyển dụng đẩy nhẹ gọng kính, suy ngẫm đôi chút rồi ghi chú lại.",
    serious: "Nhà tuyển dụng giữ nét mặt điềm tĩnh, lặng lẽ chuyển sang mục tiếp theo.",
    timeout: "Đã hết 60 giây suy nghĩ! Nhà tuyển dụng khẽ lắc đầu và chuyển sang câu kế tiếp."
  },

  resultSummaries: {
    pass: {
      badge: "ĐẬU PHỎNG VẤN",
      message: "Xin chúc mừng! Tư duy giải quyết vấn đề và bản lĩnh xử lý tình huống của bạn rất thuyết phục hội đồng tuyển dụng."
    },
    consider: {
      badge: "CÂN NHẮC",
      message: "Bạn có thái độ cầu thị và nhiều góc nhìn hợp lý, tuy nhiên hội đồng cần cân nhắc thêm về độ sắc bén trong một số tình huống khó."
    },
    fail: {
      badge: "TRƯỢT",
      message: "Cảm ơn bạn đã tham gia! Cách ưu tiên xử lý tình huống hôm nay chưa thật sự khớp với tiêu chí vị trí hiện tại."
    }
  },

  questions: [
    {
      question: "Chào bạn! Khi giới thiệu bản thân trong 1 phút đầu, bạn sẽ chọn cách mở đầu nào để tạo ấn tượng tốt nhất?",
      answers: [
        {
          text: "Tóm tắt ngắn gọn kinh nghiệm cốt lõi, 1 kết quả nổi bật nhất từng đạt được và lý do năng lực đó khớp với nhu cầu hiện tại của vị trí.",
          score: 3,
          reaction: "happy"
        },
        {
          text: "Trình bày mạch lạc quá trình học tập và các công việc đã làm theo trình tự thời gian để nhà tuyển dụng nắm bức tranh toàn diện nhất.",
          score: 2,
          reaction: "thinking"
        },
        {
          text: "Chia sẻ chân thành về đam mê với ngành nghề, tinh thần sẵn sàng học hỏi từ đầu và mong muốn gắn bó lâu dài cùng tập thể.",
          score: 1,
          reaction: "serious"
        }
      ]
    },
    {
      question: "Khi được hỏi về lý do tìm kiếm cơ hội mới thay vì tiếp tục ở môi trường cũ, bạn sẽ chia sẻ theo hướng nào?",
      answers: [
        {
          text: "Trân trọng những gì đã học được ở nơi cũ, đồng thời nêu rõ mình đang cần phạm vi bài toán lớn hơn phù hợp với định hướng của công ty mới.",
          score: 3,
          reaction: "happy"
        },
        {
          text: "Chia sẻ thẳng thắn rằng khối lượng việc ở nơi cũ đã quá quen thuộc, ít còn cơ hội thăng tiến nên muốn làm mới bản thân.",
          score: 2,
          reaction: "thinking"
        },
        {
          text: "Giải thích khách quan những bất cập trong quy trình quản lý ở nơi cũ để nhà tuyển dụng hiểu vì sao mình cần môi trường chuyên nghiệp hơn.",
          score: 1,
          reaction: "serious"
        }
      ]
    },
    {
      question: "Nếu nhà tuyển dụng hỏi thẳng về điểm hạn chế lớn nhất của bạn trong công việc, bạn sẽ trả lời thế nào?",
      answers: [
        {
          text: "Nêu một điểm hạn chế có thật nhưng không chí mạng, kèm theo công cụ hoặc thói quen cụ thể mình đang áp dụng để kiểm soát nó mỗi ngày.",
          score: 3,
          reaction: "happy"
        },
        {
          text: "Chia sẻ rằng mình đôi khi hơi cầu toàn, hay rà soát chi tiết nhiều vòng trước khi bàn giao để đảm bảo chất lượng cao nhất.",
          score: 2,
          reaction: "thinking"
        },
        {
          text: "Nhận mình chưa có nhiều kinh nghiệm ở một vài mảng nâng cao nhưng bù lại luôn sẵn sàng làm thêm giờ để bắt kịp tiến độ.",
          score: 1,
          reaction: "serious"
        }
      ]
    },
    {
      question: "Cùng một buổi chiều, bạn vừa có báo cáo định kỳ đến hạn, vừa nhận thêm yêu cầu gấp từ quản lý và lời nhờ hỗ trợ từ đồng nghiệp. Bạn ưu tiên sao?",
      answers: [
        {
          text: "Đánh giá nhanh mức độ khẩn cấp và tác động của cả 3 việc, xác nhận lại thứ tự ưu tiên với quản lý rồi hẹn khung giờ hỗ trợ đồng nghiệp rõ ràng.",
          score: 3,
          reaction: "happy"
        },
        {
          text: "Tập trung dứt điểm ngay yêu cầu gấp của quản lý trước tiên, sau đó tự thu xếp ở lại muộn hơn để hoàn thành báo cáo và giúp đồng nghiệp.",
          score: 2,
          reaction: "thinking"
        },
        {
          text: "Hoàn thành báo cáo định kỳ đã cam kết từ trước cho trọn trách nhiệm cá nhân, rồi mới lần lượt xử lý việc phát sinh sau.",
          score: 1,
          reaction: "serious"
        }
      ]
    },
    {
      question: "Trong cuộc họp chung, đề xuất bạn chuẩn bị rất kỹ bất ngờ bị một đồng nghiệp phản bác khá thẳng thắn. Bạn xử lý thế nào ngay lúc đó?",
      answers: [
        {
          text: "Lắng nghe trọn vẹn luận điểm của họ, đặt câu hỏi làm rõ góc nhìn rủi ro và đề nghị đối chiếu cả hai phương án trên tiêu chí mục tiêu dự án.",
          score: 3,
          reaction: "happy"
        },
        {
          text: "Giữ thái độ ôn hòa, tạm ghi nhận ý kiến để cuộc họp không căng thẳng rồi chủ động gặp riêng đồng nghiệp đó trao đổi sâu hơn sau buổi họp.",
          score: 2,
          reaction: "thinking"
        },
        {
          text: "Bình tĩnh trình bày lại toàn bộ số liệu và lập luận từ đầu đến cuối ngay tại chỗ để bảo vệ tính thuyết phục cho đề xuất của mình.",
          score: 1,
          reaction: "serious"
        }
      ]
    },
    {
      question: "Mới nhận việc được 2 tuần, bạn nhận thấy một quy trình làm việc hiện tại của phòng đang khá thủ công và tốn thời gian. Bạn sẽ làm gì?",
      answers: [
        {
          text: "Làm đúng quy trình hiện hành để hiểu rõ lý do tồn tại của từng bước, sau đó dựng thử bản cải tiến nhỏ có số liệu so sánh rồi mới đề xuất.",
          score: 3,
          reaction: "happy"
        },
        {
          text: "Chủ động góp ý ngay trong buổi họp tuần đầu tiên để cả nhóm sớm tiết kiệm thời gian và thấy được tinh thần đóng góp của nhân sự mới.",
          score: 1,
          reaction: "serious"
        },
        {
          text: "Tuân thủ nghiêm túc quy trình chung của phòng ban trong suốt thời gian thử việc, đợi khi chính thức quen hết mọi người mới nêu ý kiến.",
          score: 2,
          reaction: "thinking"
        }
      ]
    },
    {
      question: "Khi làm dự án chung, một thành viên khác chậm tiến độ khiến phần việc kế tiếp của bạn có nguy cơ trễ theo. Bạn chọn cách nào?",
      answers: [
        {
          text: "Trao đổi riêng sớm để nắm điểm nghẽn thực sự của bạn ấy, thống nhất mốc bàn giao từng phần nhỏ và cập nhật rủi ro minh bạch với trưởng nhóm.",
          score: 3,
          reaction: "happy"
        },
        {
          text: "Chủ động san sẻ, nhận làm phụ luôn một phần đầu việc của bạn ấy để đảm bảo tiến độ chung của cả đội không bị ảnh hưởng.",
          score: 2,
          reaction: "thinking"
        },
        {
          text: "Báo cáo ngay tình trạng chậm trễ lên nhóm chung của dự án để trưởng nhóm kịp thời nắm thông tin và phân công lại trách nhiệm.",
          score: 1,
          reaction: "serious"
        }
      ]
    },
    {
      question: "Chỉ còn 30 phút nữa là gửi báo cáo quan trọng cho khách hàng, bạn phát hiện một sai lệch nhỏ trong bảng số liệu phụ. Bạn sẽ quyết định ra sao?",
      answers: [
        {
          text: "Khoanh vùng ngay mức độ ảnh hưởng; nếu chưa kịp rà hết trước giờ gửi thì xin lùi ngắn hạn có lý do rõ ràng thay vì gửi đi số liệu chưa chuẩn.",
          score: 3,
          reaction: "happy"
        },
        {
          text: "Gửi đúng giờ bản báo cáo chính để giữ uy tín tiến độ trước, đồng thời âm thầm kiểm tra lại và gửi bản đính chính phụ lục ngay sau đó.",
          score: 1,
          reaction: "serious"
        },
        {
          text: "Tạm lược bỏ bảng số liệu phụ đang nghi vấn khỏi báo cáo để kịp gửi đúng hạn với những phần thông tin đã chắc chắn chính xác.",
          score: 2,
          reaction: "thinking"
        }
      ]
    },
    {
      question: "Quản lý giao cho bạn một đầu việc hoàn toàn mới với yêu cầu ban đầu khá ngắn gọn và mơ hồ. Bước đầu tiên bạn làm là gì?",
      answers: [
        {
          text: "Tự phác thảo nhanh mục tiêu, kết quả đầu ra dự kiến và 2–3 câu hỏi cốt lõi rồi xin 10 phút trao đổi lại với quản lý để chốt đúng hướng ngay từ đầu.",
          score: 3,
          reaction: "happy"
        },
        {
          text: "Chủ động tự nghiên cứu tài liệu và làm thử một bản nháp hoàn chỉnh theo cách hiểu tốt nhất của mình trước khi mang lên xin ý kiến quản lý.",
          score: 2,
          reaction: "thinking"
        },
        {
          text: "Nhắn hỏi chi tiết quản lý từng bước yêu cầu và tiêu chí cụ thể ngay khi nhận việc để tránh hiểu sai làm mất thời gian sửa lại.",
          score: 1,
          reaction: "serious"
        }
      ]
    },
    {
      question: "Phòng ban phối hợp đề nghị bạn xử lý gấp một yêu cầu nằm ngoài phạm vi thỏa thuận ban đầu vì khách đang giục. Bạn phản hồi thế nào?",
      answers: [
        {
          text: "Thể hiện thiện chí hỗ trợ nhưng nêu rõ tác động tới các đầu việc hiện tại, cùng thống nhất phương án tạm thời gọn nhất hoặc xin duyệt đổi độ ưu tiên.",
          score: 3,
          reaction: "happy"
        },
        {
          text: "Linh hoạt hỗ trợ xử lý ngay cho kịp việc chung của công ty, sau khi xong xuôi mới ngồi lại rút kinh nghiệm về quy trình phối hợp.",
          score: 2,
          reaction: "thinking"
        },
        {
          text: "Từ chối lịch sự kèm quy định phạm vi công việc đã thống nhất, hướng dẫn họ gửi yêu cầu bổ sung qua đúng luồng phê duyệt chính thức.",
          score: 1,
          reaction: "serious"
        }
      ]
    },
    {
      question: "Bạn cần phối hợp chặt chẽ với một đồng nghiệp rất giỏi chuyên môn nhưng nói chuyện cộc lốc, dễ gây tự ái. Cách tiếp cận của bạn là gì?",
      answers: [
        {
          text: "Tập trung trao đổi ngắn gọn bằng dữ kiện, mục tiêu rõ ràng theo đúng phong cách của họ và tách bạch thái độ giao tiếp khỏi giá trị chuyên môn.",
          score: 3,
          reaction: "happy"
        },
        {
          text: "Chủ động trò chuyện thân thiện ngoài giờ làm việc để kéo gần khoảng cách tình cảm, giúp việc trao đổi công việc dần nhẹ nhàng hơn.",
          score: 2,
          reaction: "thinking"
        },
        {
          text: "Ưu tiên làm việc qua văn bản, tin nhắn hoặc email rõ ràng để hạn chế va chạm cảm xúc trực tiếp mà vẫn lưu đủ thông tin công việc.",
          score: 1,
          reaction: "serious"
        }
      ]
    },
    {
      question: "Dự án bước vào giai đoạn nước rút kéo dài 3 tuần liên tiếp với cường độ cao. Bạn làm sao để vừa giữ tiến độ vừa không kiệt sức?",
      answers: [
        {
          text: "Chia nhỏ mục tiêu theo ngày, cắt giảm các đầu việc hình thức ít tạo giá trị trong giai đoạn này và giữ nhịp nghỉ ngắn cố định để duy trì sự tỉnh táo.",
          score: 3,
          reaction: "happy"
        },
        {
          text: "Chấp nhận dồn toàn bộ thời gian cá nhân trong 3 tuần cao điểm để hoàn thành xuất sắc dự án, sau khi kết thúc sẽ xin nghỉ bù hồi phục sau.",
          score: 2,
          reaction: "thinking"
        },
        {
          text: "Giữ vững khung giờ làm việc điều độ mỗi ngày nhưng tập trung cao độ tối đa trong giờ hành chính để đảm bảo chất lượng đầu ra ổn định.",
          score: 1,
          reaction: "serious"
        }
      ]
    },
    {
      question: "Khi nhà tuyển dụng hỏi mức thu nhập kỳ vọng mà chưa công bố khung lương của vị trí, bạn sẽ đàm phán như thế nào?",
      answers: [
        {
          text: "Đưa ra một khoảng thu nhập hợp lý dựa trên khảo sát thị trường và giá trị đóng góp của bản thân, đồng thời mở lời trao đổi thêm về gói đãi ngộ tổng thể.",
          score: 3,
          reaction: "happy"
        },
        {
          text: "Nêu một con số cụ thể đúng với mức kỳ vọng cá nhân ngay từ đầu để hai bên tiết kiệm thời gian và dễ đánh giá mức độ phù hợp.",
          score: 2,
          reaction: "thinking"
        },
        {
          text: "Bày tỏ rằng ở giai đoạn đầu mình ưu tiên môi trường phát triển hơn nên hoàn toàn tin tưởng mức đề xuất theo khung đánh giá năng lực của công ty.",
          score: 1,
          reaction: "serious"
        }
      ]
    },
    {
      question: "Khi chia sẻ về định hướng nghề nghiệp trong 2–3 năm tới, câu trả lời nào phản ánh đúng nhất suy nghĩ của bạn?",
      answers: [
        {
          text: "Làm chủ sâu chuyên môn ở vị trí hiện tại trong năm đầu, sau đó mở rộng khả năng dẫn dắt dự án hoặc kèm cặp nhân sự mới gắn với sự phát triển của công ty.",
          score: 3,
          reaction: "happy"
        },
        {
          text: "Đặt mục tiêu rõ ràng phấn đấu lên vị trí quản lý đội nhóm trong vòng 2 năm để thử thách năng lực điều hành và tạo ảnh hưởng lớn hơn.",
          score: 2,
          reaction: "thinking"
        },
        {
          text: "Tập trung làm thật tốt công việc trước mắt mỗi ngày thay vì đặt mục tiêu xa, vì khi làm tốt thì cơ hội phù hợp sẽ tự nhiên mở ra.",
          score: 1,
          reaction: "serious"
        }
      ]
    },
    {
      question: "Cuối buổi phỏng vấn, nhà tuyển dụng hỏi: “Bạn có câu hỏi nào dành cho chúng tôi không?”. Bạn sẽ chọn hỏi điều gì?",
      answers: [
        {
          text: "Hỏi về kỳ vọng cụ thể và thước đo thành công quan trọng nhất đối với nhân sự ở vị trí này trong 3–6 tháng đầu tiên.",
          score: 3,
          reaction: "happy"
        },
        {
          text: "Hỏi kỹ hơn về lộ trình đánh giá tăng lương, chế độ phúc lợi và chính sách làm việc linh hoạt của công ty dành cho nhân viên chính thức.",
          score: 1,
          reaction: "serious"
        },
        {
          text: "Hỏi về cơ cấu phối hợp giữa các thành viên trong nhóm và văn hóa chia sẻ, phản hồi công việc hằng ngày tại phòng ban.",
          score: 2,
          reaction: "thinking"
        }
      ]
    }
  ]
};
