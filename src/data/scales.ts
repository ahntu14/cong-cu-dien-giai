import type { RiskLevel } from "../utils/getRiskLevel";

export type Scale = {
  id: string;
  name: string;
  noProblemMax: number;
  expertMin: number;
  comments: Record<RiskLevel, string>;
  recommendations: Partial<Record<RiskLevel, string>>;
};

export const SCALES: Scale[] = [
  {
    id: "stress",
    name: "Stress",
    noProblemMax: 11.516,
    expertMin: 15.855,
    comments: {
      noProblem: "Kết quả trắc nghiệm cho thấy em không gặp vấn đề về stress\n\nRối loạn stress: Stress là một phản ứng đối với tình huống mà một người cảm thấy bị đe dọa hoặc lo lắng. Sự căng thẳng có thể là tích cực (ví dụ: chuẩn bị biểu diễn văn nghệ trước toàn trường) hoặc tiêu cực (ví dụ: đối phó với thiên tai)\n\nVí dụ về stress: Trước một kì thi quan trọng, em cảm thấy mệt mỏi, thường xuyên đau đầu, choáng váng, mất ngủ, dễ xúc động",
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ bị rối loạn stress\n\nRối loạn stress: Stress là một phản ứng đối với tình huống mà một người cảm thấy bị đe dọa hoặc lo lắng. Sự căng thẳng có thể là tích cực (ví dụ: chuẩn bị biểu diễn văn nghệ trước toàn trường) hoặc tiêu cực (ví dụ: đối phó với thiên tai)\n\nVí dụ về stress: Trước một kì thi quan trọng, em cảm thấy mệt mỏi, thường xuyên đau đầu, choáng váng, mất ngủ, dễ xúc động",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao bị rối loạn stress. Vì vậy, em nên gặp chuyên gia để có thể được tư vấn thêm\n\nRối loạn stress: Stress là một phản ứng đối với tình huống mà một người cảm thấy bị đe dọa hoặc lo lắng. Sự căng thẳng có thể là tích cực (ví dụ: chuẩn bị biểu diễn văn nghệ trước toàn trường) hoặc tiêu cực (ví dụ: đối phó với thiên tai)\n\nVí dụ về stress: Trước một kì thi quan trọng, em cảm thấy mệt mỏi, thường xuyên đau đầu, choáng váng, mất ngủ, dễ xúc động",
    },
    recommendations: {
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ bị rối loạn stress. Em nên:\n\n- Hít thở sâu và thư giãn\n\n- Tập Yoga hàng ngày\n\n- Khi bị rối loạn stress, em có thể sẽ bị đau dạ dày, trào ngược thực quản, do đó em nên bổ sung một số thực phẩm như: sữa chua và pho mát mềm lên men\n\n- Nhai kẹo cao su\n\n- Nói chuyện với bạn bè cũng là một cách giảm stress hiệu quả\n\n- Nghe nhạc cổ điển hoặc nhạc thư giãn\n\n- Tham gia các khóa học đào tạo kỹ năng xã hội và giải quyết vấn đề",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao bị rối loạn stress. Em nên:\n\n- Hít thở sâu và thư giãn\n\n- Tập Yoga hàng ngày\n\n- Khi bị rối loạn stress, em có thể sẽ bị đau dạ dày, trào ngược thực quản, do đó em nên bổ sung một số thực phẩm như: sữa chua và pho mát mềm lên men\n\n- Nhai kẹo cao su\n\n- Nói chuyện với bạn bè cũng là một cách giảm stress hiệu quả\n\n- Nghe nhạc cổ điển hoặc nhạc thư giãn\n\n- Tham gia các khóa học đào tạo kỹ năng xã hội và giải quyết vấn đề",
    },
  },
  {
    id: "anxiety",
    name: "Lo âu",
    noProblemMax: 7.867,
    expertMin: 11.28,
    comments: {
      noProblem: "Kết quả trắc nghiệm cho thấy em không gặp vấn đề về rối loạn lo âu\n\nRối loạn lo âu: Rối loạn lo âu là sự lo sợ quá mức trước một tình huống xảy ra, có tính chất vô lí, lặp lại và kéo dài gây ảnh hưởng tới sự thích nghi với cuộc sống. Khi lo âu và sợ hãi quá mức sẽ ảnh hưởng nghiêm trọng đến cuộc sống, điều này vẫn tiếp tục ngay cả khi mối lo thực tế đã kết thúc thì đó là bệnh lí.\n\nVí dụ về rối loạn lo âu: Em cảm thấy sợ nước ngay cả khi em không tiếp xúc với nó và sự sợ hãi này khiến cho em không thể tập trung làm việc khác",
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ bị rối loạn lo âu.\n\nRối loạn lo âu: Rối loạn lo âu là sự lo sợ quá mức trước một tình huống xảy ra, có tính chất vô lí, lặp lại và kéo dài gây ảnh hưởng tới sự thích nghi với cuộc sống. Khi lo âu và sợ hãi quá mức sẽ ảnh hưởng nghiêm trọng đến cuộc sống, điều này vẫn tiếp tục ngay cả khi mối lo thực tế đã kết thúc thì đó là bệnh lí.\n\nVí dụ về rối loạn lo âu: Em cảm thấy sợ nước ngay cả khi em không tiếp xúc với nó và sự sợ hãi này khiến cho em không thể tập trung làm việc khác",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao bị rối loạn lo âu. Vì vậy, em nên gặp chuyên gia để có thể được tư vấn thêm\n\nRối loạn lo âu: Rối loạn lo âu là sự lo sợ quá mức trước một tình huống xảy ra, có tính chất vô lí, lặp lại và kéo dài gây ảnh hưởng tới sự thích nghi với cuộc sống. Khi lo âu và sợ hãi quá mức sẽ ảnh hưởng nghiêm trọng đến cuộc sống, điều này vẫn tiếp tục ngay cả khi mối lo thực tế đã kết thúc thì đó là bệnh lí.\n\nVí dụ về rối loạn lo âu: Em cảm thấy sợ nước ngay cả khi em không tiếp xúc với nó và sự sợ hãi này khiến cho em không thể tập trung làm việc khác",
    },
    recommendations: {
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ bị rối loạn lo âu. Em hãy:\n\n- Hít thở sâu và thư giãn\n\n- Ngủ và nghỉ ngơi đầy đủ\n\n- Dành thời gian cho những người mà em yêu thích\n\n- Tập thể dục nhịp điệu\n\n- Tập Yoga hàng ngày\n\n- Nghe nhạc cổ điển hoặc nhạc thư giãn\n\n- Nhai kẹo cao su",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao bị rối loạn lo âu. Em hãy:\n\n- Hít thở sâu và thư giãn\n\n- Ngủ và nghỉ ngơi đầy đủ\n\n- Dành thời gian cho những người mà em yêu thích\n\n- Tập thể dục nhịp điệu\n\n- Tập Yoga hàng ngày\n\n- Nghe nhạc cổ điển hoặc nhạc thư giãn\n\n- Nhai kẹo cao su",
    },
  },
  {
    id: "depression",
    name: "Trầm cảm",
    noProblemMax: 8.855,
    expertMin: 12.94,
    comments: {
      noProblem: "Kết quả trắc nghiệm cho thấy em không gặp vấn đề về trầm cảm\n\nRối loạn trầm cảm: Trầm cảm là một căn bệnh phổ biến và có ảnh hưởng tiêu cực nghiêm trọng đến cảm giác của em, cách em nghĩ và hành động. Trầm cảm gây ra cảm giác buồn bã và/ hoặc mất sự hứng thú đến các hoạt động mà trước đây nó tạo sự vui vẻ. Trầm cảm có thể gây ra nhiều vấn đề về cảm xúc, thể chất và có thể làm giảm khả năng của một người trong công việc hay sinh hoạt ở nhà\n\nVí dụ về trầm cảm: Đã từng rất thích chơi các môn thể thao và coi nó là hoạt động hàng ngày. Nhưng bây giờ không còn hứng thú với bất kì môn thể thao nào. Đồng thời cảm thấy buồn chán và trống rỗng",
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ bị rối loạn trầm cảm.\n\nRối loạn trầm cảm: Trầm cảm là một căn bệnh phổ biến và có ảnh hưởng tiêu cực nghiêm trọng đến cảm giác của em, cách em nghĩ và hành động. Trầm cảm gây ra cảm giác buồn bã và/ hoặc mất sự hứng thú đến các hoạt động mà trước đây nó tạo sự vui vẻ. Trầm cảm có thể gây ra nhiều vấn đề về cảm xúc, thể chất và có thể làm giảm khả năng của một người trong công việc hay sinh hoạt ở nhà\n\nVí dụ về trầm cảm: Đã từng rất thích chơi các môn thể thao và coi nó là hoạt động hàng ngày. Nhưng bây giờ không còn hứng thú với bất kì môn thể thao nào. Đồng thời cảm thấy buồn chán và trống rỗng",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao bị rối loạn trầm cảm. Vì vậy, em nên gặp chuyên gia để có thể được tư vấn thêm\n\nRối loạn trầm cảm: Trầm cảm là một căn bệnh phổ biến và có ảnh hưởng tiêu cực nghiêm trọng đến cảm giác của em, cách em nghĩ và hành động. Trầm cảm gây ra cảm giác buồn bã và/ hoặc mất sự hứng thú đến các hoạt động mà trước đây nó tạo sự vui vẻ. Trầm cảm có thể gây ra nhiều vấn đề về cảm xúc, thể chất và có thể làm giảm khả năng của một người trong công việc hay sinh hoạt ở nhà\n\nVí dụ về trầm cảm: Đã từng rất thích chơi các môn thể thao và coi nó là hoạt động hàng ngày. Nhưng bây giờ không còn hứng thú với bất kì môn thể thao nào. Đồng thời cảm thấy buồn chán và trống rỗng",
    },
    recommendations: {
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ bị rối loạn trầm cảm. Em nên:\n\n- Hít thở sâu và thư giãn\n\n- Viết nhật ký\n\n- Từ bỏ những thói quen không lành mạnh\n\n- Tham gia vào các hoạt động yêu thích hoặc đã từng yêu thích\n\n- Chơi thể thao\n\n- Có thời gian ngủ nghỉ hợp lý\n\n- Tập thể dục nhịp điệu\n\n- Làm mới lại các mối quan hệ\n\n- Tập Yoga hàng ngày\n\n- Em hãy trò chuyện và gặp gỡ những người bạn mà em cho rằng họ có những sở thích giống em và họ là những người tinh tế, biết nhìn nhận và đánh giá sự việc\n\n- Tham gia các hoạt động thể chất ngoài trời",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao bị rối loạn trầm cảm. Em nên:\n\n- Hít thở sâu và thư giãn\n\n- Viết nhật ký\n\n- Từ bỏ những thói quen không lành mạnh\n\n- Tham gia vào các hoạt động yêu thích hoặc đã từng yêu thích\n\n- Chơi thể thao\n\n- Có thời gian ngủ nghỉ hợp lý\n\n- Tập thể dục nhịp điệu\n\n- Làm mới lại các mối quan hệ\n\n- Tập Yoga hàng ngày\n\n- Em hãy trò chuyện và gặp gỡ những người bạn mà em cho rằng họ có những sở thích giống em và họ là những người tinh tế, biết nhìn nhận và đánh giá sự việc\n\n- Tham gia các hoạt động thể chất ngoài trời",
    },
  },
  {
    id: "attention",
    name: "Khó tập trung",
    noProblemMax: 12.119,
    expertMin: 16.505,
    comments: {
      noProblem: "Kết quả trắc nghiệm cho thấy em không gặp khó khăn trong việc tập trung\n\nKhó tập trung: Thường khó duy trì sự tập trung khi nghe giảng, thảo luận. Hay quên các hoạt động hàng ngày như: làm việc vặt trong nhà, giữ lời hứa,… Thường đánh mất các vật dụng cần thiết cho học tập/ công việc như bút, thước, …",
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ gặp khó khăn trong việc tập trung\n\nKhó tập trung: Thường khó duy trì sự tập trung khi nghe giảng, thảo luận. Hay quên các hoạt động hàng ngày như: làm việc vặt trong nhà, giữ lời hứa,… Thường đánh mất các vật dụng cần thiết cho học tập/ công việc như bút, thước, …",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao gặp khó khăn trong việc tập trung. Vì vậy, em nên gặp chuyên gia để có thể được tư vấn thêm\n\nKhó tập trung: Thường khó duy trì sự tập trung khi nghe giảng, thảo luận. Hay quên các hoạt động hàng ngày như: làm việc vặt trong nhà, giữ lời hứa,… Thường đánh mất các vật dụng cần thiết cho học tập/ công việc như bút, thước, …",
    },
    recommendations: {
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ gặp khó khăn trong việc tập trung. Em nên:\n\n- Đảm bảo sức khỏe và dinh dưỡng cho cơ thể\n\n- Lập kế hoạch cho ngày mới\n\n- Đảm bảo không gian học tập/ làm việc phù hợp\n\n- Ngồi thiền\n\n- Tập thể dục đều đặn\n\n- Thời gian nào làm việc ấy\n\n- Ngủ đủ giấc\n\n- Học về thiền và thực hiện nó hàng ngày\n\n- Bổ sung thực phẩm có chứa chất béo bão hòa như: quả bơ, ô-liu, cá hồi, cá thu,..\n\n- Sau giờ học hoặc cuối tuần em nên ra ngoài trời chơi và tham gia các hoạt động bên ngoài, tiếp xúc với thiên nhiên\n\n- Giảm thời gian xem ti vi trong ngày, nên xem dưới 3h đồng hồ",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao gặp khó khăn trong việc tập trung. Em nên:\n\n- Đảm bảo sức khỏe và dinh dưỡng cho cơ thể\n\n- Lập kế hoạch cho ngày mới\n\n- Đảm bảo không gian học tập/ làm việc phù hợp\n\n- Ngồi thiền\n\n- Tập thể dục đều đặn\n\n- Thời gian nào làm việc ấy\n\n- Ngủ đủ giấc\n\n- Học về thiền và thực hiện nó hàng ngày\n\n- Bổ sung thực phẩm có chứa chất béo bão hòa như: quả bơ, ô-liu, cá hồi, cá thu,..\n\n- Sau giờ học hoặc cuối tuần em nên ra ngoài trời chơi và tham gia các hoạt động bên ngoài, tiếp xúc với thiên nhiên\n\n- Giảm thời gian xem ti vi trong ngày, nên xem dưới 3h đồng hồ",
    },
  },
  {
    id: "hyperactivity",
    name: "Tăng động",
    noProblemMax: 10.113,
    expertMin: 14.85,
    comments: {
      noProblem: "Kết quả trắc nghiệm cho thấy em không gặp vấn đề về rối loạn tăng động\n\nTăng động: Là việc có các hoạt động thái quá, khác biệt nhiều so với trẻ cùng tuổi như: Thường cử động tay, chân liên tục hoặc đứng ngồi không yên; nói quá nhiều; thường nhanh nhảu trả lời trước khi nghe được đầy đủ câu hỏi\n\nVí dụ về tăng động: Trong giờ học, em cảm thấy bứt rứt, bồn chồn và không thể ngồi yên một chỗ mà quay ngang/dọc, trêu đùa bạn khác, thậm chí tự ý ra khỏi chỗ ngồi",
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ bị rối loạn tăng động\n\nTăng động: Là việc có các hoạt động thái quá, khác biệt nhiều so với trẻ cùng tuổi như: Thường cử động tay, chân liên tục hoặc đứng ngồi không yên; nói quá nhiều; thường nhanh nhảu trả lời trước khi nghe được đầy đủ câu hỏi\n\nVí dụ về tăng động: Trong giờ học, em cảm thấy bứt rứt, bồn chồn và không thể ngồi yên một chỗ mà quay ngang/dọc, trêu đùa bạn khác, thậm chí tự ý ra khỏi chỗ ngồi",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao bị rối loạn tăng động. Vì vậy, em nên gặp chuyên gia để có thể được tư vấn thêm\n\nTăng động: Là việc có các hoạt động thái quá, khác biệt nhiều so với trẻ cùng tuổi như: Thường cử động tay, chân liên tục hoặc đứng ngồi không yên; nói quá nhiều; thường nhanh nhảu trả lời trước khi nghe được đầy đủ câu hỏi\n\nVí dụ về tăng động: Trong giờ học, em cảm thấy bứt rứt, bồn chồn và không thể ngồi yên một chỗ mà quay ngang/dọc, trêu đùa bạn khác, thậm chí tự ý ra khỏi chỗ ngồi",
    },
    recommendations: {
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ bị rối loạn tăng động. Em nên:\n\n- Lập kế hoạch cho bản thân: Làm bài tập về nhà thường xuyên, tập thể dục, thư giãn, ăn uống, đi uống, đi ngủ và thức dậy để bắt đầu một ngày mới\n\n- Có chế độ ăn uống và dinh dưỡng\n\n- Hạn chế tiếp xúc với màn hình tivi, máy tính. Mỗi ngày chỉ nên dùng từ 30 phút đến 1 tiếng\n\n- Học về thiền và thực hiện nó hàng ngày\n\n- Bổ sung thực phẩm có chứa chất béo bão hòa như: quả bơ, ô-liu, cá hồi, cá thu,..",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao bị rối loạn tăng động. Em nên:\n\n- Lập kế hoạch cho bản thân: Làm bài tập về nhà thường xuyên, tập thể dục, thư giãn, ăn uống, đi uống, đi ngủ và thức dậy để bắt đầu một ngày mới\n\n- Có chế độ ăn uống và dinh dưỡng\n\n- Hạn chế tiếp xúc với màn hình tivi, máy tính. Mỗi ngày chỉ nên dùng từ 30 phút đến 1 tiếng\n\n- Học về thiền và thực hiện nó hàng ngày\n\n- Bổ sung thực phẩm có chứa chất béo bão hòa như: quả bơ, ô-liu, cá hồi, cá thu,..",
    },
  },
  {
    id: "socialCommunication",
    name: "Khó khăn về giao tiếp xã hội",
    noProblemMax: 19.338,
    expertMin: 27.264,
    comments: {
      noProblem: "Kết quả trắc nghiệm cho thấy em không gặp khó khăn trong giao tiếp\n\nKhó khăn trong giao tiếp: Khó khăn trong giao tiếp là việc em bị suy giảm khả năng giao tiếp và nó ảnh hưởng đến đời sống/ công việc của em như: Em không biết cách giao tiếp sao cho phù hợp với hoàn cảnh. Em không hiểu được những điều không nói thẳng như thành ngữ, câu đùa,…\n\nVí dụ về khó khăn trong giao tiếp: Khi đến trường không biết cách bắt chuyện với các bạn, không biết phải nói chuyện sao cho phù hợp",
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ gặp khó khăn trong giao tiếp\n\nKhó khăn trong giao tiếp: Khó khăn trong giao tiếp là việc em bị suy giảm khả năng giao tiếp và nó ảnh hưởng đến đời sống/ công việc của em như: Em không biết cách giao tiếp sao cho phù hợp với hoàn cảnh. Em không hiểu được những điều không nói thẳng như thành ngữ, câu đùa,…\n\nVí dụ về khó khăn trong giao tiếp: Khi đến trường không biết cách bắt chuyện với các bạn, không biết phải nói chuyện sao cho phù hợp",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao gặp khó khăn trong giao tiếp. Vì vậy, em nên gặp chuyên gia để có thể được tư vấn thêm\n\nKhó khăn trong giao tiếp: Khó khăn trong giao tiếp là việc em bị suy giảm khả năng giao tiếp và nó ảnh hưởng đến đời sống/ công việc của em như: Em không biết cách giao tiếp sao cho phù hợp với hoàn cảnh. Em không hiểu được những điều không nói thẳng như thành ngữ, câu đùa,…\n\nVí dụ về khó khăn trong giao tiếp: Khi đến trường không biết cách bắt chuyện với các bạn, không biết phải nói chuyện sao cho phù hợp",
    },
    recommendations: {
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ gặp khó khăn trong giao tiếp. Em nên:\n\n- Hình dung trước về cuộc giao tiếp để tạo niềm tin vào chính suy nghĩ của mình\n\n- Tập nói chuyện phiếm\n\n- Sử dụng ngôn ngữ đơn giản, mộc mạc nhưng đủ ý, lời nói chân thực, giản dị\n\n- Kiên nhẫn lắng nghe",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao gặp khó khăn trong giao tiếp. Em nên:\n\n- Hình dung trước về cuộc giao tiếp để tạo niềm tin vào chính suy nghĩ của mình\n\n- Tập nói chuyện phiếm\n\n- Sử dụng ngôn ngữ đơn giản, mộc mạc nhưng đủ ý, lời nói chân thực, giản dị\n\n- Kiên nhẫn lắng nghe",
    },
  },
  {
    id: "learning",
    name: "Khó khăn học tập",
    noProblemMax: 11.991,
    expertMin: 16.163,
    comments: {
      noProblem: "Kết quả trắc nghiệm cho thấy em không gặp khó khăn trong học tập\n\nKhó khăn trong học tập: Là việc em gặp khó khăn đáng kể trong các kĩ năng nghe, nói, đọc, viết, lí luận và toán học. Em không hiểu được một văn bản, giải được một bài toán đơn giản hay phát âm không chuẩn trong khi hầu hết các em cùng trang lứa có thể làm được\n\nVí dụ về khó khăn trong học tập: em hiểu 1 + 1 = 2 nhưng lại không biết 2 – 1 bằng mấy",
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ gặp khó khăn trong học tập\n\nKhó khăn trong học tập: Là việc em gặp khó khăn đáng kể trong các kĩ năng nghe, nói, đọc, viết, lí luận và toán học. Em không hiểu được một văn bản, giải được một bài toán đơn giản hay phát âm không chuẩn trong khi hầu hết các em cùng trang lứa có thể làm được\n\nVí dụ về khó khăn trong học tập: em hiểu 1 + 1 = 2 nhưng lại không biết 2 – 1 bằng mấy",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao gặp khó khăn trong học tập. Vì vậy, em nên gặp chuyên gia để có thể được tư vấn thêm\n\nKhó khăn trong học tập: Là việc em gặp khó khăn đáng kể trong các kĩ năng nghe, nói, đọc, viết, lí luận và toán học. Em không hiểu được một văn bản, giải được một bài toán đơn giản hay phát âm không chuẩn trong khi hầu hết các em cùng trang lứa có thể làm được\n\nVí dụ về khó khăn trong học tập: em hiểu 1 + 1 = 2 nhưng lại không biết 2 – 1 bằng mấy",
    },
    recommendations: {
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ gặp khó khăn trong học tập. Em nên:\n\n- Bổ sung vitamin, khoáng chất thiết yếu cho cơ thể (vitamin vitamins -\n\nNiacinamide hoặc niacin, ascorbic acid, B1, B2, B12, E,…)\n\n- Loại bỏ chế độ “ăn vặt” trong các bữa ăn hàng ngày (chủ yếu là kẹo và đồ ăn chứa đường)\n\n- Thông báo với gia đình để cùng nhau đưa ra biện pháp\n\n- Vị trí học bài cần yên tĩnh\n\n- Nói với giáo viên để thay đổi vị trí ngồi ở lớp: Chỗ ngồi gần bảng, gần bàn giáo viên\n\n- Cùng bố mẹ/ giáo viên lên kế hoạch học tập chi tiết\n\n- Bổ sung thực phẩm có chứa chất béo bão hòa như: quả bơ, ô-liu, cá hồi, cá thu,..\n\n- Giảm thời gian xem ti vi trong ngày, nên xem dưới 3h đồng hồ",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao gặp khó khăn trong học tập. Em nên:\n\n- Bổ sung vitamin, khoáng chất thiết yếu cho cơ thể (vitamin vitamins -\n\nNiacinamide hoặc niacin, ascorbic acid, B1, B2, B12, E,…)\n\n- Loại bỏ chế độ “ăn vặt” trong các bữa ăn hàng ngày (chủ yếu là kẹo và đồ ăn chứa đường)\n\n- Thông báo với gia đình để cùng nhau đưa ra biện pháp\n\n- Vị trí học bài cần yên tĩnh\n\n- Nói với giáo viên để thay đổi vị trí ngồi ở lớp: Chỗ ngồi gần bảng, gần bàn giáo viên\n\n- Cùng bố mẹ/ giáo viên lên kế hoạch học tập chi tiết\n\n- Bổ sung thực phẩm có chứa chất béo bão hòa như: quả bơ, ô-liu, cá hồi, cá thu,..\n\n- Giảm thời gian xem ti vi trong ngày, nên xem dưới 3h đồng hồ",
    },
  },
  {
    id: "careerOrientation",
    name: "Khó khăn trong định hướng nghề nghiệp",
    noProblemMax: 123.741,
    expertMin: 164.416,
    comments: {
      noProblem: "Kết quả trắc nghiệm cho thấy em không gặp khó khăn trong định hướng nghề nghiệp\n\nKhó khăn trong định hướng nghề nghiệp: Là việc em không hiểu bản thân muốn gì, có khả năng gì. Em cũng không biết tìm kiếm thông tin về nghề nghiệp. Em cũng gặp khó khăn trong cả việc đưa ra quyết định.\n\nVí dụ về khó khăn trong định hướng nghề nghiệp: Có hai trường đại học mà em muốn học nhưng đến cuối cùng em không thể chọn lựa và phải bố mẹ phải lựa chọn thay em",
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ gặp khó khăn trong định hướng nghề nghiệp\n\nKhó khăn trong định hướng nghề nghiệp: Là việc em không hiểu bản thân muốn gì, có khả năng gì. Em cũng không biết tìm kiếm thông tin về nghề nghiệp. Em cũng gặp khó khăn trong cả việc đưa ra quyết định.\n\nVí dụ về khó khăn trong định hướng nghề nghiệp: Có hai trường đại học mà em muốn học nhưng đến cuối cùng em không thể chọn lựa và phải bố mẹ phải lựa chọn thay em",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao gặp khó khăn trong định hướng nghề nghiệp. Vì vậy, em nên gặp chuyên gia để có thể được tư vấn thêm\n\nKhó khăn trong định hướng nghề nghiệp: Là việc em không hiểu bản thân muốn gì, có khả năng gì. Em cũng không biết tìm kiếm thông tin về nghề nghiệp. Em cũng gặp khó khăn trong cả việc đưa ra quyết định.\n\nVí dụ về khó khăn trong định hướng nghề nghiệp: Có hai trường đại học mà em muốn học nhưng đến cuối cùng em không thể chọn lựa và phải bố mẹ phải lựa chọn thay em",
    },
    recommendations: {
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ gặp khó khăn trong định hướng nghề nghiệp. Em nên:\n\n- Các hoạt động học tập cần được chú ý và sáng tạo hơn. Từ sự đa dạng của kiến thức mà xác định được lĩnh vực phù hợp với bản thân\n\n- Tham gia những buổi tư vấn nghề nghiệp của nhà trường từ sớm. Có thể đề xuất với giáo viên và nhà trường cung cấp các buổi tư vấn nghề nghiệp bao gồm cả lí thuyết và thực hành\n\n- Xác định rõ ưu điểm của bản thân và học theo sở trường, theo những gì bản thân muốn chứ không phải người lớn muốn\n\n- Học cách đưa ra lựa chọn từ những việc đơn giản nhất: chọn quần áo, loại dầu gội, màu son,…\n\n- Nên hỏi ý kiến của mọi người trước khi đưa ra quyết định nghề nghiệp để có được lựa chọn tốt nhất\n\n- Liệt kê ra một danh sách công việc em mong muốn, phân tích các khía cạnh của nó, từ đó loại trừ và chọn ra công việc có những đặc điểm em muốn nhất",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao gặp khó khăn trong định hướng nghề nghiệp. Em nên:\n\n- Các hoạt động học tập cần được chú ý và sáng tạo hơn. Từ sự đa dạng của kiến thức mà xác định được lĩnh vực phù hợp với bản thân\n\n- Tham gia những buổi tư vấn nghề nghiệp của nhà trường từ sớm. Có thể đề xuất với giáo viên và nhà trường cung cấp các buổi tư vấn nghề nghiệp bao gồm cả lí thuyết và thực hành\n\n- Xác định rõ ưu điểm của bản thân và học theo sở trường, theo những gì bản thân muốn chứ không phải người lớn muốn\n\n- Học cách đưa ra lựa chọn từ những việc đơn giản nhất: chọn quần áo, loại dầu gội, màu son,…\n\n- Nên hỏi ý kiến của mọi người trước khi đưa ra quyết định nghề nghiệp để có được lựa chọn tốt nhất\n\n- Liệt kê ra một danh sách công việc em mong muốn, phân tích các khía cạnh của nó, từ đó loại trừ và chọn ra công việc có những đặc điểm em muốn nhất",
    },
  },
  {
    id: "parentsRelationship",
    name: "Khó khăn trong mối quan hệ với cha mẹ",
    noProblemMax: 11.042,
    expertMin: 15.033,
    comments: {
      noProblem: "Kết quả trắc nghiệm cho thấy em không gặp khó khăn trong mối quan hệ với cha mẹ\n\nKhó khăn trong mối quan hệ với cha mẹ: Em dường như không thể thân thiết với cha mẹ. Dù chỉ là bị nhắc nhở nhẹ nhàng cũng khiến em khó chịu. Là khi em và bố mẹ không thể hiểu nhau và không tôn trong ý kiến của nhau.\n\nVí dụ về khó khăn trong mối quan hệ với cha mẹ: Bố mẹ không hiểu em, luôn áp đặt em phải làm cái này cái khác, không tôn trọng suy nghĩ, lời nói của em",
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ gặp khó khăn trong mối quan hệ với cha mẹ\n\nKhó khăn trong mối quan hệ với cha mẹ: Em dường như không thể thân thiết với cha mẹ. Dù chỉ là bị nhắc nhở nhẹ nhàng cũng khiến em khó chịu. Là khi em và bố mẹ không thể hiểu nhau và không tôn trong ý kiến của nhau.\n\nVí dụ về khó khăn trong mối quan hệ với cha mẹ: Bố mẹ không hiểu em, luôn áp đặt em phải làm cái này cái khác, không tôn trọng suy nghĩ, lời nói của em",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao gặp khó khăn trong mối quan hệ với cha mẹ. Vì vậy, em nên gặp chuyên gia để có thể được tư vấn thêm\n\nKhó khăn trong mối quan hệ với cha mẹ: Em dường như không thể thân thiết với cha mẹ. Dù chỉ là bị nhắc nhở nhẹ nhàng cũng khiến em khó chịu. Là khi em và bố mẹ không thể hiểu nhau và không tôn trong ý kiến của nhau.\n\nVí dụ về khó khăn trong mối quan hệ với cha mẹ: Bố mẹ không hiểu em, luôn áp đặt em phải làm cái này cái khác, không tôn trọng suy nghĩ, lời nói của em",
    },
    recommendations: {
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ gặp khó khăn trong mối quan hệ với cha mẹ. Em nên:\n\n- Thường xuyên nói chuyện với cha mẹ, kể những chuyện em đã gặp trong ngày\n\n- Cha mẹ là những người từng trải. Họ xứng đáng để được chúng ta tôn trọng\n\n- Hãy đặt mình vào vị trí của cha mẹ\n\n- Giữ bình tĩnh khi nói chuyện với cha mẹ\n\n- Học cách tha thứ bởi họ cũng phải học cách để làm cha mẹ",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao gặp khó khăn trong mối quan hệ với cha mẹ. Em nên:\n\n- Thường xuyên nói chuyện với cha mẹ, kể những chuyện em đã gặp trong ngày\n\n- Cha mẹ là những người từng trải. Họ xứng đáng để được chúng ta tôn trọng\n\n- Hãy đặt mình vào vị trí của cha mẹ\n\n- Giữ bình tĩnh khi nói chuyện với cha mẹ\n\n- Học cách tha thứ bởi họ cũng phải học cách để làm cha mẹ",
    },
  },
  {
    id: "teachersRelationship",
    name: "Khó khăn trong mối quan hệ với thầy cô",
    noProblemMax: 8.17,
    expertMin: 11.585,
    comments: {
      noProblem: "Kết quả trắc nghiệm cho thấy em không gặp khó khăn trong mối quan hệ với thầy cô\n\nKhó khăn trong mối quan hệ với thầy cô: Dù muốn nhưng em không thể thiết lập mối quan hệ với thầy cô và thường xuyên gặp mâu thuẫn với thầy cô.\n\nVí dụ về khó khăn trong mối quan hệ với thầy cô: Gặp thầy cô giáo nhưng em không chào sau đó có cảm giác bị giáo viên trù và cảm thấy khó chịu khi học môn của giáo viên đó",
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ gặp khó khăn trong mối quan hệ với thầy cô\n\nKhó khăn trong mối quan hệ với thầy cô: Dù muốn nhưng em không thể thiết lập mối quan hệ với thầy cô và thường xuyên gặp mâu thuẫn với thầy cô.\n\nVí dụ về khó khăn trong mối quan hệ với thầy cô: Gặp thầy cô giáo nhưng em không chào sau đó có cảm giác bị giáo viên trù và cảm thấy khó chịu khi học môn của giáo viên đó",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao gặp khó khăn trong mối quan hệ với thầy cô. Vì vậy, em nên gặp chuyên gia để có thể được tư vấn thêm\n\nKhó khăn trong mối quan hệ với thầy cô: Dù muốn nhưng em không thể thiết lập mối quan hệ với thầy cô và thường xuyên gặp mâu thuẫn với thầy cô.\n\nVí dụ về khó khăn trong mối quan hệ với thầy cô: Gặp thầy cô giáo nhưng em không chào sau đó có cảm giác bị giáo viên trù và cảm thấy khó chịu khi học môn của giáo viên đó",
    },
    recommendations: {
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ gặp khó khăn trong mối quan hệ với thầy cô. Em nên:\n\n- Nếu cảm thấy đáng ra mình phải được điểm cao hơn: Hãy bình tĩnh và giải trình với thầy cô, đừng nổi giận hay chỉ trích họ\n\n- Nếu thầy cô thiên vị, hãy nói với bố mẹ và họ chắc chắn sẽ có cách giải quyết phù hợp\n\n- Viết nhật kí: Tên thầy cô mà em yêu quý và tại sao? Ghi tên thầy cô mà em thấy khó ưa và tại sao? Khi ghi ra như vậy em sẽ nhìn rõ vấn đề hơn và có cách giải quyết phù hợp",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao gặp khó khăn trong mối quan hệ với thầy cô. Em nên:\n\n- Nếu cảm thấy đáng ra mình phải được điểm cao hơn: Hãy bình tĩnh và giải trình với thầy cô, đừng nổi giận hay chỉ trích họ\n\n- Nếu thầy cô thiên vị, hãy nói với bố mẹ và họ chắc chắn sẽ có cách giải quyết phù hợp\n\n- Viết nhật kí: Tên thầy cô mà em yêu quý và tại sao? Ghi tên thầy cô mà em thấy khó ưa và tại sao? Khi ghi ra như vậy em sẽ nhìn rõ vấn đề hơn và có cách giải quyết phù hợp",
    },
  },
  {
    id: "friendsRelationship",
    name: "Khó khăn trong mối quan hệ với bạn bè",
    noProblemMax: 11.915,
    expertMin: 17.031,
    comments: {
      noProblem: "Kết quả trắc nghiệm cho thấy em không gặp khó khăn trong mối quan hệ với bạn bè\n\nKhó khăn trong mối quan hệ với bạn bè: Là việc em gặp khó khăn khi thiết lập mối quan hệ với bạn bè. Em gần như không thể tâm sự với các bạn. Thường xuyên xảy ra mâu thuẫn và cảm thấy khó chịu về điều đó.\n\nVí dụ về khó khăn trong mối quan hệ với bạn bè: Em bị bạn bè cô lập, tẩy chay, không ai chơi với em",
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ gặp khó khăn trong mối quan hệ với bạn bè\n\nKhó khăn trong mối quan hệ với bạn bè: Là việc em gặp khó khăn khi thiết lập mối quan hệ với bạn bè. Em gần như không thể tâm sự với các bạn. Thường xuyên xảy ra mâu thuẫn và cảm thấy khó chịu về điều đó.\n\nVí dụ về khó khăn trong mối quan hệ với bạn bè: Em bị bạn bè cô lập, tẩy chay, không ai chơi với em",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao gặp khó khăn trong mối quan hệ với bạn bè. Vì vậy, em nên gặp chuyên gia để có thể được tư vấn thêm\n\nKhó khăn trong mối quan hệ với bạn bè: Là việc em gặp khó khăn khi thiết lập mối quan hệ với bạn bè. Em gần như không thể tâm sự với các bạn. Thường xuyên xảy ra mâu thuẫn và cảm thấy khó chịu về điều đó.\n\nVí dụ về khó khăn trong mối quan hệ với bạn bè: Em bị bạn bè cô lập, tẩy chay, không ai chơi với em",
    },
    recommendations: {
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ gặp khó khăn trong mối quan hệ với bạn bè. Em nên:\n\n- Khi gặp chuyện nên bình tĩnh, cùng nhau ngồi xuống và nói chuyện\n\n- Giữ cho suy nghĩ được cởi mở\n\n- Đối xử với bạn bè như cách mà em muốn hộ đối xử với mình\n\n- Dành thời gian với những người bạn thân thiết",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao gặp khó khăn trong mối quan hệ với bạn bè. Em nên:\n\n- Khi gặp chuyện nên bình tĩnh, cùng nhau ngồi xuống và nói chuyện\n\n- Giữ cho suy nghĩ được cởi mở\n\n- Đối xử với bạn bè như cách mà em muốn hộ đối xử với mình\n\n- Dành thời gian với những người bạn thân thiết",
    },
  },
  {
    id: "oppositionalBehavior",
    name: "Hành vi thách thức – chống đối",
    noProblemMax: 7.961,
    expertMin: 11.508,
    comments: {
      noProblem: "Kết quả trắc nghiệm cho thấy em không gặp vấn đề về rối loạn hành vi thách thức – chống đối\n\nHành vi thách thức – chống đối: là một kiểu tâm trạng tức giận, có hành vi giận dữ/ thách thức hoặc có tính hận thù. Em thường dễ tức giận, mất bình tĩnh dẫn đến các hành vi không đúng đắn\n\nVí dụ về hành vi thách thức – chống đối: Em không làm bài tập khi giáo viên yêu cầu",
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ bị rối loạn hành vi – thách thức chống đối\n\nHành vi thách thức – chống đối: là một kiểu tâm trạng tức giận, có hành vi giận dữ/ thách thức hoặc có tính hận thù. Em thường dễ tức giận, mất bình tĩnh dẫn đến các hành vi không đúng đắn\n\nVí dụ về hành vi thách thức – chống đối: Em không làm bài tập khi giáo viên yêu cầu",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao bị rối loạn hành vi – thách thức chống đối. Vì vậy, em nên gặp chuyên gia để có thể được tư vấn thêm\n\nHành vi thách thức – chống đối: là một kiểu tâm trạng tức giận, có hành vi giận dữ/ thách thức hoặc có tính hận thù. Em thường dễ tức giận, mất bình tĩnh dẫn đến các hành vi không đúng đắn\n\nVí dụ về hành vi thách thức – chống đối: Em không làm bài tập khi giáo viên yêu cầu",
    },
    recommendations: {
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ bị rối loạn hành vi – thách thức chống đối. Em nên:\n\n- Thông báo với gia đình để có cách giải quyết\n\n- Đối với gia đình:\n\n+ Mỗi thành viên trong gia đình chia sẻ về những điều họ nghĩ gây nên vấn đề, tại sao vấn đề lại xảy ra. Những thành viên khác trong gia đình diễn đạt lại theo ý hiểu của mình để chắc chắn tất cả đều hiểu nhau\n\n+ Lần lượt đưa ra những giải pháp có thể thực hiện\n\n+ Lần lượt đánh giá những ưu điểm và hạn chế của từng giải pháp. Giải pháp nào được nhiều người ủng hộ nhất sẽ được sử dụng và mọi người phải chấp nhận\n\n+ Thực hiện giải pháp và kiểm tra tính hiệu quả của nó",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao bị rối loạn hành vi – thách thức chống đối. Em nên:\n\n- Thông báo với gia đình để có cách giải quyết\n\n- Đối với gia đình:\n\n+ Mỗi thành viên trong gia đình chia sẻ về những điều họ nghĩ gây nên vấn đề, tại sao vấn đề lại xảy ra. Những thành viên khác trong gia đình diễn đạt lại theo ý hiểu của mình để chắc chắn tất cả đều hiểu nhau\n\n+ Lần lượt đưa ra những giải pháp có thể thực hiện\n\n+ Lần lượt đánh giá những ưu điểm và hạn chế của từng giải pháp. Giải pháp nào được nhiều người ủng hộ nhất sẽ được sử dụng và mọi người phải chấp nhận\n\n+ Thực hiện giải pháp và kiểm tra tính hiệu quả của nó",
    },
  },
  {
    id: "conductDisorder",
    name: "Rối loạn hành vi ứng xử",
    noProblemMax: 5.192,
    expertMin: 8.34,
    comments: {
      noProblem: "Kết quả trắc nghiệm cho thấy em không gặp vấn đề về rối loạn hành vi ứng xử\n\nRối loạn hành vi ứng xử: Là việc lặp đi lặp lại các hành vi trái với luật lệ và các chuẩn mực xã hội: Thường xuyên nói dối, đánh cắp đồ vật của người khác hay thường xuyên trốn học\n\nVí dụ về rối loạn hành vi ứng xử: Một tuần có 30 tiết học, ngày nào em cũng trốn 2 tiết; thường xuyên lấy đồ của người khác mà không xin phép. Dù đã bị kỉ luật/ nhắc nhở nhưng em vẫn tiếp tục",
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ bị rối loạn hành vi ứng xử\n\nRối loạn hành vi ứng xử: Là việc lặp đi lặp lại các hành vi trái với luật lệ và các chuẩn mực xã hội: Thường xuyên nói dối, đánh cắp đồ vật của người khác hay thường xuyên trốn học\n\nVí dụ về rối loạn hành vi ứng xử: Một tuần có 30 tiết học, ngày nào em cũng trốn 2 tiết; thường xuyên lấy đồ của người khác mà không xin phép. Dù đã bị kỉ luật/ nhắc nhở nhưng em vẫn tiếp tục",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao bị rối loạn hành vi ứng xử. Vì vậy, em nên gặp chuyên gia để có thể được tư vấn thêm\n\nRối loạn hành vi ứng xử: Là việc lặp đi lặp lại các hành vi trái với luật lệ và các chuẩn mực xã hội: Thường xuyên nói dối, đánh cắp đồ vật của người khác hay thường xuyên trốn học\n\nVí dụ về rối loạn hành vi ứng xử: Một tuần có 30 tiết học, ngày nào em cũng trốn 2 tiết; thường xuyên lấy đồ của người khác mà không xin phép. Dù đã bị kỉ luật/ nhắc nhở nhưng em vẫn tiếp tục",
    },
    recommendations: {
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ bị rối loạn hành vi ứng xử. Em nên:\n\n- Thông báo với gia đình để cùng nhau có cách giải quyết\n\n- Đối với cha mẹ:\n\n+ Tận dụng những thế mạnh của gia đình mình để quản lý gia đình và hành vi của trẻ\n\n+ Cha mẹ dần loại bỏ những khó khăn và căng thẳng trong gia đình, mâu thuẫn vợ chồng\n\n+ Cần học tập những kĩ năng làm cha mẹ, cách thức để duy trì những nguyên tắc trong gia đình để giúp trẻ xa dần với nhóm bạn xấu và tăng cường mối quan hệ với những nhóm bạn tích cực\n\n+ Giúp trẻ tránh những sự kiện tiêu cực xung quanh hàng xóm láng giềng",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao bị rối loạn hành vi ứng xử. Em nên:\n\n- Thông báo với gia đình để cùng nhau có cách giải quyết\n\n- Đối với cha mẹ:\n\n+ Tận dụng những thế mạnh của gia đình mình để quản lý gia đình và hành vi của trẻ\n\n+ Cha mẹ dần loại bỏ những khó khăn và căng thẳng trong gia đình, mâu thuẫn vợ chồng\n\n+ Cần học tập những kĩ năng làm cha mẹ, cách thức để duy trì những nguyên tắc trong gia đình để giúp trẻ xa dần với nhóm bạn xấu và tăng cường mối quan hệ với những nhóm bạn tích cực\n\n+ Giúp trẻ tránh những sự kiện tiêu cực xung quanh hàng xóm láng giềng",
    },
  },
  {
    id: "aggression",
    name: "Gây hấn",
    noProblemMax: 15.354,
    expertMin: 22.355,
    comments: {
      noProblem: "Kết quả trắc nghiệm cho thấy em không gặp vấn đề về gây hấn\n\nGây hấn: là những biểu hiện mang tính chất xâm hại, nhằm làm tổn thương người khác, chính bản thân mình hoặc các vật thể xung quanh một cách có chủ đích mặc dù có đạt được hay không\n\nVí dụ về gây hấn: Em bị bố mẹ mắng và sau đó em đập phá đồ vật trong phòng em",
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ có tính gây hấn\n\nGây hấn: là những biểu hiện mang tính chất xâm hại, nhằm làm tổn thương người khác, chính bản thân mình hoặc các vật thể xung quanh một cách có chủ đích mặc dù có đạt được hay không\n\nVí dụ về gây hấn: Em bị bố mẹ mắng và sau đó em đập phá đồ vật trong phòng em",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao có tính gây hấn. Vì vậy, em nên gặp chuyên gia để có thể được tư vấn thêm\n\nGây hấn: là những biểu hiện mang tính chất xâm hại, nhằm làm tổn thương người khác, chính bản thân mình hoặc các vật thể xung quanh một cách có chủ đích mặc dù có đạt được hay không\n\nVí dụ về gây hấn: Em bị bố mẹ mắng và sau đó em đập phá đồ vật trong phòng em",
    },
    recommendations: {
      risk: "Kết quả trắc nghiệm cho thấy em có nguy cơ có tính gây hấn. Em nên:\n\n- Khi gặp chuyện gì khiến em cảm thấy ấm ức hãy đếm từ 1 đến 10 để làm xao nhãng điều đó\n\n- Chia sẻ sự khó chịu với chính người gây ra điều đó",
      expert: "Kết quả trắc nghiệm cho thấy em có nguy cơ cao có tính gây hấn. Em nên:\n\n- Khi gặp chuyện gì khiến em cảm thấy ấm ức hãy đếm từ 1 đến 10 để làm xao nhãng điều đó\n\n- Chia sẻ sự khó chịu với chính người gây ra điều đó",
    },
  },
];
