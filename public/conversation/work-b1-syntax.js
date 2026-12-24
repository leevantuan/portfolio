/* Talk · Mẫu câu đi làm B1 — phân tích câu (thành phần + từ loại + IPA từng từ).
   key = id của CARDS trong work-phrases.js (id = vị trí trong WORK_PHRASES + 1).
   role: S Chủ ngữ · V Động từ · O Tân ngữ · C Bổ ngữ · A Trạng ngữ · X Khác
   pos : n Danh · v Động · aux Trợ động · adj Tính · adv Trạng · det Hạn định · pron Đại · prep Giới · conj Liên · int Thán · part Tiểu từ ('to' trước động từ nguyên mẫu)
   Dạng rút gọn (I'm, it's, don't...) giữ nguyên 1 từ, đặt trong khối thành phần chính, note ghi dạng đầy đủ.
   IPA từng từ lấy nguyên từ chuỗi ipa của câu trong work-b1-data.js (từ nối gạch có IPA 2 token thì ipa gồm cả 2 token).
   Kiểm tra: node tools/check-work-a1-syntax.js --level b1 */
window.WORK_SYNTAX = {
  1: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn (need + to V = cần làm gì).", words: [ {w:"need", pos:"v", ipa:"niːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm động từ nguyên mẫu có 'to', 'meet' + cụm danh từ 'the deadline' (meet the deadline = kịp hạn chót).", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"meet", pos:"v", ipa:"miːt"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"deadline", pos:"n", ipa:"ˈdɛdlaɪn"} ] }
  ]},
  2: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'submitted', thì quá khứ đơn của 'submit'.", words: [ {w:"submitted", pos:"v", ipa:"səbˈmɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'report' (bản báo cáo).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"report", pos:"n", ipa:"rɪˈpɔːrt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'morning' (sáng nay).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"morning", pos:"n", ipa:"ˈmɔːrnɪŋ"} ] }
  ]},
  3: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'attended', thì quá khứ đơn của 'attend'.", words: [ {w:"attended", pos:"v", ipa:"əˈtɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ bổ nghĩa 'training' + danh từ chính 'session' (buổi đào tạo).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"session", pos:"n", ipa:"ˈsɛʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  4: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', thì quá khứ đơn của 'update'.", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ bổ nghĩa 'project' + danh từ chính 'timeline' (tiến độ dự án).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"project", pos:"n", ipa:"ˈprɒdʒɛkt"}, {w:"timeline", pos:"n", ipa:"ˈtaɪmlaɪn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  5: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'handled', thì quá khứ đơn của 'handle'.", words: [ {w:"handled", pos:"v", ipa:"ˈhændəld"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'complaint' (lời phàn nàn).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"complaint", pos:"n", ipa:"kəmˈpleɪnt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'professionally' (một cách chuyên nghiệp).", words: [ {w:"professionally", pos:"adv", ipa:"prəˈfɛʃənəli"} ] }
  ]},
  6: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'requested', thì quá khứ đơn của 'request'.", words: [ {w:"requested", pos:"v", ipa:"rɪˈkwɛstɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'additional' + danh từ số nhiều 'responsibilities' (thêm trách nhiệm).", words: [ {w:"additional", pos:"adj", ipa:"əˈdɪʃənl"}, {w:"responsibilities", pos:"n", ipa:"rɪˌspɒnsəˈbɪlətiz"} ] }
  ]},
  7: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'discussed', thì quá khứ đơn của 'discuss'.", words: [ {w:"discussed", pos:"v", ipa:"dɪˈskʌst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'issue' (vấn đề).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"issue", pos:"n", ipa:"ˈɪʃuː"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + danh từ 'management' (với ban quản lý).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"management", pos:"n", ipa:"ˈmænɪdʒmənt"} ] }
  ]},
  8: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', thì quá khứ đơn của 'review'.", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjuːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'contract' (hợp đồng).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"contract", pos:"n", ipa:"ˈkɒntrækt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'carefully' (cẩn thận).", words: [ {w:"carefully", pos:"adv", ipa:"ˈkɛəfəli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  9: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', thì quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'assignment' (nhiệm vụ được giao).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"assignment", pos:"n", ipa:"əˈsaɪnmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'ahead' (trước, sớm hơn dự kiến).", words: [ {w:"ahead", pos:"adv", ipa:"əˈhɛd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  10: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'received', thì quá khứ đơn của 'receive'.", words: [ {w:"received", pos:"v", ipa:"rɪˈsiːvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'positive' + danh từ không đếm được 'feedback' (phản hồi tích cực).", words: [ {w:"positive", pos:"adj", ipa:"ˈpɒzətɪv"}, {w:"feedback", pos:"n", ipa:"ˈfiːdbæk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'week' (tuần này).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"week", pos:"n", ipa:"wiːk"} ] }
  ]},
  11: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'prepared', thì quá khứ đơn của 'prepare'.", words: [ {w:"prepared", pos:"v", ipa:"prɪˈpɛəd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'presentation' (bài thuyết trình).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'last' + danh từ 'night' (tối qua).", words: [ {w:"last", pos:"det", ipa:"læst"}, {w:"night", pos:"n", ipa:"naɪt"} ] }
  ]},
  12: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'organized', thì quá khứ đơn của 'organize'.", words: [ {w:"organized", pos:"v", ipa:"ˈɔːɡənaɪzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'meeting' (cuộc họp).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'efficiently' (hiệu quả).", words: [ {w:"efficiently", pos:"adv", ipa:"ɪˈfɪʃəntli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  13: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'scheduled', thì quá khứ đơn của 'schedule'.", words: [ {w:"scheduled", pos:"v", ipa:"ˈskɛdʒuːld"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ bổ nghĩa 'client' + danh từ chính 'appointment' (một cuộc hẹn khác với khách hàng).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðə"}, {w:"client", pos:"n", ipa:"ˈklaɪənt"}, {w:"appointment", pos:"n", ipa:"əˈpɔɪntmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  14: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'managed', thì quá khứ đơn của 'manage'.", words: [ {w:"managed", pos:"v", ipa:"ˈmænɪdʒd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'several' + danh từ số nhiều 'projects' (vài dự án).", words: [ {w:"several", pos:"det", ipa:"ˈsɛvrəl"}, {w:"projects", pos:"n", ipa:"ˈprɒdʒekts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'simultaneously' (cùng lúc).", words: [ {w:"simultaneously", pos:"adv", ipa:"ˌsaɪməlˈteɪniəsli"} ] }
  ]},
  15: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'resolved', thì quá khứ đơn của 'resolve'.", words: [ {w:"resolved", pos:"v", ipa:"rɪˈzɒlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'problem' (vấn đề).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"problem", pos:"n", ipa:"ˈprɒbləm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ chỉ cách thức, trạng từ chính 'quickly', 'quite' bổ nghĩa (khá nhanh).", words: [ {w:"quite", pos:"adv", ipa:"kwaɪt"}, {w:"quickly", pos:"adv", ipa:"ˈkwɪkli"} ] }
  ]},
  16: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'submitted', thì quá khứ đơn của 'submit'.", words: [ {w:"submitted", pos:"v", ipa:"səbˈmɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'my' + danh từ chính 'application' (đơn ứng tuyển).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"application", pos:"n", ipa:"ˌæplɪˈkeɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'morning' (sáng nay).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"morning", pos:"n", ipa:"ˈmɔːrnɪŋ"} ] }
  ]},
  17: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'attended', thì quá khứ đơn của 'attend'.", words: [ {w:"attended", pos:"v", ipa:"əˈtɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'an' + tính từ 'online' + danh từ chính 'workshop' (hội thảo trực tuyến).", words: [ {w:"an", pos:"det", ipa:"ən"}, {w:"online", pos:"adj", ipa:"ˈɒnlaɪn"}, {w:"workshop", pos:"n", ipa:"ˈwɜːkʃɒp"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  18: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'explained', thì quá khứ đơn của 'explain'.", words: [ {w:"explained", pos:"v", ipa:"ɪkˈspleɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'process' (quy trình).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"process", pos:"n", ipa:"ˈprəʊsɛs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ chỉ cách thức, trạng từ chính 'clearly', 'very' nhấn mạnh (rất rõ ràng).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"clearly", pos:"adv", ipa:"ˈklɪəli"} ] }
  ]},
  19: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'shared', thì quá khứ đơn của 'share'.", words: [ {w:"shared", pos:"v", ipa:"ʃeəd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'document' (tài liệu).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"document", pos:"n", ipa:"ˈdɒkjəmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + đại từ bất định 'everyone' (với mọi người).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"everyone", pos:"pron", ipa:"ˈɛvrɪwʌn"} ] }
  ]},
  20: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'coordinated', thì quá khứ đơn của 'coordinate'.", words: [ {w:"coordinated", pos:"v", ipa:"kəʊˈɔːdɪneɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'event' (sự kiện).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"event", pos:"n", ipa:"ɪˈvɛnt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'successfully' (thành công).", words: [ {w:"successfully", pos:"adv", ipa:"səkˈsɛsfəli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  21: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'negotiated', thì quá khứ đơn của 'negotiate'.", words: [ {w:"negotiated", pos:"v", ipa:"nɪˈɡəʊʃieɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'agreement' (thỏa thuận).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"agreement", pos:"n", ipa:"əˈɡriːmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'confidently' (tự tin).", words: [ {w:"confidently", pos:"adv", ipa:"ˈkɒnfɪdəntli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  22: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'participated in', quá khứ đơn của 'participate in' (tham gia vào), giới từ 'in' đi kèm động từ.", words: [ {w:"participated", pos:"v", ipa:"pɑːˈtɪsɪpeɪtɪd"}, {w:"in", pos:"prep", ipa:"ɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'discussion' (cuộc thảo luận).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"discussion", pos:"n", ipa:"dɪˈskʌʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'actively' (tích cực).", words: [ {w:"actively", pos:"adv", ipa:"ˈæktɪvli"} ] }
  ]},
  23: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'approved', thì quá khứ đơn của 'approve'.", words: [ {w:"approved", pos:"v", ipa:"əˈpruːvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'proposal' (đề xuất).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"proposal", pos:"n", ipa:"prəˈpəʊzl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ cách thức, 'without' + danh từ 'hesitation' (không do dự).", words: [ {w:"without", pos:"prep", ipa:"wɪˈðaʊt"}, {w:"hesitation", pos:"n", ipa:"ˌhɛzɪˈteɪʃən"} ] }
  ]},
  24: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'monitored', thì quá khứ đơn của 'monitor'.", words: [ {w:"monitored", pos:"v", ipa:"ˈmɒnɪtəd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'progress' (tiến độ).", words: [ {w:"progress", pos:"n", ipa:"ˈprəʊɡrɛs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'throughout' + cụm danh từ 'the project' (suốt dự án).", words: [ {w:"throughout", pos:"prep", ipa:"θruːˈaʊt"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"project", pos:"n", ipa:"ˈprɒdʒɛkt"} ] }
  ]},
  25: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'followed', thì quá khứ đơn của 'follow'.", words: [ {w:"followed", pos:"v", ipa:"ˈfɒləʊd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ số nhiều 'instructions' (hướng dẫn).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"instructions", pos:"n", ipa:"ɪnˈstrʌkʃənz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ chỉ cách thức, trạng từ chính 'carefully', 'very' nhấn mạnh (rất cẩn thận).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"carefully", pos:"adv", ipa:"ˈkɛəfəli"} ] }
  ]},
  26: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'analyzed', thì quá khứ đơn của 'analyze'.", words: [ {w:"analyzed", pos:"v", ipa:"ˈænəlaɪzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ số nhiều 'results' (kết quả).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"results", pos:"n", ipa:"rɪˈzʌlts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh động từ (V-ing) 'reporting' (trước khi báo cáo).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔː"}, {w:"reporting", pos:"v", ipa:"rɪˈpɔːtɪŋ"} ] }
  ]},
  27: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'recommended', thì quá khứ đơn của 'recommend'.", words: [ {w:"recommended", pos:"v", ipa:"ˌrɛkəˈmɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'several' + danh từ số nhiều 'improvements' (vài cải tiến).", words: [ {w:"several", pos:"det", ipa:"ˈsɛvrəl"}, {w:"improvements", pos:"n", ipa:"ɪmˈpruːvmənts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' + danh từ số nhiều 'meetings' (trong các cuộc họp).", words: [ {w:"during", pos:"prep", ipa:"ˈdjʊərɪŋ"}, {w:"meetings", pos:"n", ipa:"ˈmiːtɪŋz"} ] }
  ]},
  28: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', thì quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ bổ nghĩa 'training' + danh từ chính 'course' (khóa đào tạo).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"course", pos:"n", ipa:"kɔːs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'successfully' (thành công).", words: [ {w:"successfully", pos:"adv", ipa:"səkˈsɛsfəli"} ] }
  ]},
  29: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'responded to', quá khứ đơn của 'respond to' (phản hồi, giải quyết), giới từ 'to' đi kèm động từ.", words: [ {w:"responded", pos:"v", ipa:"rɪˈspɒndɪd"}, {w:"to", pos:"prep", ipa:"tə"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'complaints' (các lời phàn nàn).", words: [ {w:"complaints", pos:"n", ipa:"kəmˈpleɪnts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'professionally' (một cách chuyên nghiệp).", words: [ {w:"professionally", pos:"adv", ipa:"prəˈfɛʃənəli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  30: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'delegated', thì quá khứ đơn của 'delegate'.", words: [ {w:"delegated", pos:"v", ipa:"ˈdɛlɪɡeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'tasks' (công việc), delegate + việc + to + người = giao việc cho ai.", words: [ {w:"tasks", pos:"n", ipa:"tɑːsks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'to' + cụm danh từ 'team members' (thành viên nhóm), chỉ người nhận việc.", words: [ {w:"to", pos:"prep", ipa:"tə"}, {w:"team", pos:"n", ipa:"tiːm"}, {w:"members", pos:"n", ipa:"ˈmɛmbəz"} ] }
  ]},
  31: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'attended', thì quá khứ đơn của 'attend'.", words: [ {w:"attended", pos:"v", ipa:"əˈtɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'conference' (hội nghị).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"conference", pos:"n", ipa:"ˈkɒnfərəns"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'last' + danh từ 'weekend' (cuối tuần trước).", words: [ {w:"last", pos:"det", ipa:"læst"}, {w:"weekend", pos:"n", ipa:"ˈwiːkɛnd"} ] }
  ]},
  32: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'developed', thì quá khứ đơn của 'develop'.", words: [ {w:"developed", pos:"v", ipa:"dɪˈvɛləpt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'new' + danh từ số nhiều 'skills' (kỹ năng mới).", words: [ {w:"new", pos:"adj", ipa:"njuː"}, {w:"skills", pos:"n", ipa:"skɪlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ cách thức, 'through' + danh từ 'practice' (nhờ luyện tập).", words: [ {w:"through", pos:"prep", ipa:"θruː"}, {w:"practice", pos:"n", ipa:"ˈpræktɪs"} ] }
  ]},
  33: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'achieved', thì quá khứ đơn của 'achieve'.", words: [ {w:"achieved", pos:"v", ipa:"əˈtʃiːvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'his' + danh từ số nhiều 'targets' (chỉ tiêu).", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"targets", pos:"n", ipa:"ˈtɑːɡɪts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'quarter' (quý này).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"quarter", pos:"n", ipa:"ˈkwɔːtə"} ] }
  ]},
  34: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'prepared', thì quá khứ đơn của 'prepare'.", words: [ {w:"prepared", pos:"v", ipa:"prɪˈpɛəd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'detailed' + danh từ số nhiều 'notes' (ghi chú chi tiết).", words: [ {w:"detailed", pos:"adj", ipa:"dɪˈteɪld"}, {w:"notes", pos:"n", ipa:"nəʊts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'beforehand' (trước đó).", words: [ {w:"beforehand", pos:"adv", ipa:"bɪˈfɔːhænd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  35: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', thì quá khứ đơn của 'update'.", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'her' + danh từ 'resume' (sơ yếu lý lịch, CV).", words: [ {w:"her", pos:"det", ipa:"hɜː"}, {w:"resume", pos:"n", ipa:"rɛzjʊˈmeɪ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'recently' (gần đây).", words: [ {w:"recently", pos:"adv", ipa:"ˈriːsəntli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ nơi chốn/phương tiện 'online' (trên mạng).", words: [ {w:"online", pos:"adv", ipa:"ˈɒnlaɪn"} ] }
  ]},
  36: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'accepted', thì quá khứ đơn của 'accept'.", words: [ {w:"accepted", pos:"v", ipa:"əkˈsɛptɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'promotion' (sự thăng chức).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"promotion", pos:"n", ipa:"prəˈməʊʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'last' + danh từ 'month' (tháng trước).", words: [ {w:"last", pos:"det", ipa:"læst"}, {w:"month", pos:"n", ipa:"mʌnθ"} ] }
  ]},
  37: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'communicated', thì quá khứ đơn của 'communicate'.", words: [ {w:"communicated", pos:"v", ipa:"kəˈmjuːnɪkeɪtɪd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ tần suất 'regularly' (thường xuyên).", words: [ {w:"regularly", pos:"adv", ipa:"ˈrɛɡjʊləli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + danh từ số nhiều 'clients' (với khách hàng); communicate with = trao đổi với.", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"clients", pos:"n", ipa:"ˈklaɪənts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  38: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', thì quá khứ đơn của 'solve'.", words: [ {w:"solved", pos:"v", ipa:"sɒlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'issue' (vấn đề).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"issue", pos:"n", ipa:"ˈɪʃuː"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'independently' (độc lập).", words: [ {w:"independently", pos:"adv", ipa:"ˌɪndɪˈpɛndəntli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  39: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'presented', thì quá khứ đơn của 'present'.", words: [ {w:"presented", pos:"v", ipa:"prɪˈzɛntɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'proposal' (đề xuất).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"proposal", pos:"n", ipa:"prəˈpəʊzl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'confidently' (tự tin).", words: [ {w:"confidently", pos:"adv", ipa:"ˈkɒnfɪdəntli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  40: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', thì quá khứ đơn của 'review'.", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjuːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'my' + danh từ 'performance' (hiệu suất làm việc).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"performance", pos:"n", ipa:"pəˈfɔːməns"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'week' (tuần này).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"week", pos:"n", ipa:"wiːk"} ] }
  ]},
  41: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'maintained', thì quá khứ đơn của 'maintain'.", words: [ {w:"maintained", pos:"v", ipa:"meɪnˈteɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'good' + danh từ số nhiều 'relationships' (mối quan hệ tốt).", words: [ {w:"good", pos:"adj", ipa:"ɡʊd"}, {w:"relationships", pos:"n", ipa:"rɪˈleɪʃənʃɪps"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + danh từ số nhiều 'colleagues' (với đồng nghiệp).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"colleagues", pos:"n", ipa:"ˈkɒliːɡz"} ] }
  ]},
  42: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'improved', thì quá khứ đơn của 'improve'.", words: [ {w:"improved", pos:"v", ipa:"ɪmˈpruːvd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'productivity' (năng suất).", words: [ {w:"productivity", pos:"n", ipa:"ˌprɒdʌkˈtɪvɪti"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ phạm vi, 'across' + danh từ số nhiều 'departments' (ở các phòng ban).", words: [ {w:"across", pos:"prep", ipa:"əˈkrɒs"}, {w:"departments", pos:"n", ipa:"dɪˈpɑːtmənts"} ] }
  ]},
  43: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'attended', thì quá khứ đơn của 'attend'.", words: [ {w:"attended", pos:"v", ipa:"əˈtɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'several' + danh từ số nhiều 'interviews' (vài buổi phỏng vấn).", words: [ {w:"several", pos:"det", ipa:"ˈsɛvrəl"}, {w:"interviews", pos:"n", ipa:"ˈɪntəvjuːz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'last' + danh từ 'month' (tháng trước).", words: [ {w:"last", pos:"det", ipa:"læst"}, {w:"month", pos:"n", ipa:"mʌnθ"} ] }
  ]},
  44: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'prepared', thì quá khứ đơn của 'prepare'.", words: [ {w:"prepared", pos:"v", ipa:"prɪˈpɛəd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'documents' (tài liệu).", words: [ {w:"documents", pos:"n", ipa:"ˈdɒkjəmənts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + cụm danh từ 'the audit' (cho đợt kiểm toán).", words: [ {w:"for", pos:"prep", ipa:"fə"}, {w:"the", pos:"det", ipa:"ði"}, {w:"audit", pos:"n", ipa:"ˈɔːdɪt"} ] }
  ]},
  45: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'requested', thì quá khứ đơn của 'request'.", words: [ {w:"requested", pos:"v", ipa:"rɪˈkwɛstɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'feedback' (phản hồi).", words: [ {w:"feedback", pos:"n", ipa:"ˈfiːdbæk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + danh từ 'completion' (sau khi hoàn thành).", words: [ {w:"after", pos:"prep", ipa:"ˈɑːftə"}, {w:"completion", pos:"n", ipa:"kəmˈpliːʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  46: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'handled', thì quá khứ đơn của 'handle'.", words: [ {w:"handled", pos:"v", ipa:"ˈhændəld"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ bổ nghĩa 'customer' + danh từ chính 'inquiries' (thắc mắc của khách hàng).", words: [ {w:"customer", pos:"n", ipa:"ˈkʌstəmə"}, {w:"inquiries", pos:"n", ipa:"ɪnˈkwaɪəriz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ khoảng thời gian, 'all' + danh từ 'afternoon' (cả buổi chiều).", words: [ {w:"all", pos:"det", ipa:"ɔːl"}, {w:"afternoon", pos:"n", ipa:"ˌɑːftəˈnuːn"} ] }
  ]},
  47: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', thì quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'project' (dự án).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"project", pos:"n", ipa:"ˈprɒdʒɛkt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'successfully' (thành công).", words: [ {w:"successfully", pos:"adv", ipa:"səkˈsɛsfəli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  48: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', thì quá khứ đơn của 'update'.", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'database' (cơ sở dữ liệu).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"database", pos:"n", ipa:"ˈdeɪtəbeɪs"} ] }
  ]},
  49: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'attended', thì quá khứ đơn của 'attend'.", words: [ {w:"attended", pos:"v", ipa:"əˈtɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'meeting' (mọi cuộc họp).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'week' (tuần này).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"week", pos:"n", ipa:"wiːk"} ] }
  ]},
  50: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'followed', thì quá khứ đơn của 'follow'.", words: [ {w:"followed", pos:"v", ipa:"ˈfɒləʊd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ bổ nghĩa 'company' + danh từ số nhiều 'policies' (chính sách công ty).", words: [ {w:"company", pos:"n", ipa:"ˈkʌmpəni"}, {w:"policies", pos:"n", ipa:"ˈpɒləsiz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'consistently' (nhất quán).", words: [ {w:"consistently", pos:"adv", ipa:"kənˈsɪstəntli"} ] }
  ]},
  51: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'prepared', thì quá khứ đơn của 'prepare'.", words: [ {w:"prepared", pos:"v", ipa:"prɪˈpɛəd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ bổ nghĩa 'budget' + danh từ chính 'proposal' (đề xuất ngân sách).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"budget", pos:"n", ipa:"ˈbʌdʒɪt"}, {w:"proposal", pos:"n", ipa:"prəˈpəʊzl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  52: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', thì quá khứ đơn của 'review'.", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjuːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'several' + danh từ số nhiều 'applications' (vài hồ sơ ứng tuyển).", words: [ {w:"several", pos:"det", ipa:"ˈsɛvrəl"}, {w:"applications", pos:"n", ipa:"ˌæplɪˈkeɪʃənz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'morning' (sáng nay).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"morning", pos:"n", ipa:"ˈmɔːrnɪŋ"} ] }
  ]},
  53: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'managed', thì quá khứ đơn của 'manage'.", words: [ {w:"managed", pos:"v", ipa:"ˈmænɪdʒd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'schedule' (lịch trình).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"schedule", pos:"n", ipa:"ˈʃedjuːl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'efficiently' (hiệu quả).", words: [ {w:"efficiently", pos:"adv", ipa:"ɪˈfɪʃəntli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  54: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'attended', thì quá khứ đơn của 'attend'.", words: [ {w:"attended", pos:"v", ipa:"əˈtɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ bổ nghĩa 'leadership' + danh từ chính 'training' (khóa đào tạo lãnh đạo).", words: [ {w:"leadership", pos:"n", ipa:"ˈliːdəʃɪp"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'last' + danh từ 'month' (tháng trước).", words: [ {w:"last", pos:"det", ipa:"læst"}, {w:"month", pos:"n", ipa:"mʌnθ"} ] }
  ]},
  55: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'discussed', thì quá khứ đơn của 'discuss'.", words: [ {w:"discussed", pos:"v", ipa:"dɪˈskʌst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'future' + danh từ số nhiều 'plans' (kế hoạch tương lai).", words: [ {w:"future", pos:"adj", ipa:"ˈfjuːtʃə"}, {w:"plans", pos:"n", ipa:"plænz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + danh từ 'management' (với ban quản lý).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"management", pos:"n", ipa:"ˈmænɪdʒmənt"} ] }
  ]},
  56: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'provided', thì quá khứ đơn của 'provide'.", words: [ {w:"provided", pos:"v", ipa:"prəˈvaɪdɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'valuable' + danh từ không đếm được 'feedback' (phản hồi giá trị).", words: [ {w:"valuable", pos:"adj", ipa:"ˈvæljuəbl"}, {w:"feedback", pos:"n", ipa:"ˈfiːdbæk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' + danh từ số nhiều 'reviews' (trong các buổi đánh giá).", words: [ {w:"during", pos:"prep", ipa:"ˈdjʊərɪŋ"}, {w:"reviews", pos:"n", ipa:"rɪˈvjuːz"} ] }
  ]},
  57: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'contributed', thì quá khứ đơn của 'contribute'.", words: [ {w:"contributed", pos:"v", ipa:"kənˈtrɪbjuːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'useful' + danh từ số nhiều 'ideas' (ý tưởng hữu ích).", words: [ {w:"useful", pos:"adj", ipa:"ˈjuːsfəl"}, {w:"ideas", pos:"n", ipa:"aɪˈdɪəz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' + danh từ số nhiều 'meetings' (trong các cuộc họp).", words: [ {w:"during", pos:"prep", ipa:"ˈdjʊərɪŋ"}, {w:"meetings", pos:"n", ipa:"ˈmiːtɪŋz"} ] }
  ]},
  58: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'participated in', quá khứ đơn của 'participate in' (tham gia vào), giới từ 'in' đi kèm động từ.", words: [ {w:"participated", pos:"v", ipa:"pɑːˈtɪsɪpeɪtɪd"}, {w:"in", pos:"prep", ipa:"ɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'several' + danh từ số nhiều 'workshops' (vài buổi hội thảo).", words: [ {w:"several", pos:"det", ipa:"ˈsɛvrəl"}, {w:"workshops", pos:"n", ipa:"ˈwɜːkʃɒps"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'recently' (gần đây).", words: [ {w:"recently", pos:"adv", ipa:"ˈriːsəntli"} ] }
  ]},
  59: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'supported', thì quá khứ đơn của 'support'.", words: [ {w:"supported", pos:"v", ipa:"səˈpɔːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'new' + danh từ số nhiều 'employees' (nhân viên mới).", words: [ {w:"new", pos:"adj", ipa:"njuː"}, {w:"employees", pos:"n", ipa:"ɪmˈplɔɪiːz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' + danh từ 'onboarding' (giai đoạn hội nhập nhân viên mới).", words: [ {w:"during", pos:"prep", ipa:"ˈdjʊərɪŋ"}, {w:"onboarding", pos:"n", ipa:"ˈɒnbɔːdɪŋ"} ] }
  ]},
  60: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', thì quá khứ đơn của 'review'.", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjuːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'financial' + danh từ số nhiều 'reports' (báo cáo tài chính).", words: [ {w:"financial", pos:"adj", ipa:"faɪˈnænʃəl"}, {w:"reports", pos:"n", ipa:"rɪˈpɔːts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ tần suất, 'every' + danh từ riêng 'Friday' (thứ Sáu hằng tuần).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"Friday", pos:"n", ipa:"ˈfraɪdeɪ"} ] }
  ]},
  61: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'organized', thì quá khứ đơn của 'organize'.", words: [ {w:"organized", pos:"v", ipa:"ˈɔːɡənaɪzd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'files' (hồ sơ, tệp).", words: [ {w:"files", pos:"n", ipa:"faɪlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + cụm danh động từ 'leaving work' (trước khi tan làm).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔː"}, {w:"leaving", pos:"v", ipa:"ˈliːvɪŋ"}, {w:"work", pos:"n", ipa:"wɜːk"} ] }
  ]},
  62: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'prepared', thì quá khứ đơn của 'prepare'.", words: [ {w:"prepared", pos:"v", ipa:"prɪˈpɛəd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'materials' (tài liệu).", words: [ {w:"materials", pos:"n", ipa:"məˈtɪəriəlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + cụm danh từ 'training sessions' (cho các buổi đào tạo).", words: [ {w:"for", pos:"prep", ipa:"fə"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"sessions", pos:"n", ipa:"ˈsɛʃənz"} ] }
  ]},
  63: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ 'followed up with', quá khứ đơn của 'follow up with' (liên hệ lại, theo dõi tiếp), tiểu từ 'up' + giới từ 'with'.", words: [ {w:"followed", pos:"v", ipa:"ˈfɒləʊd"}, {w:"up", pos:"adv", ipa:"ʌp"}, {w:"with", pos:"prep", ipa:"wɪð"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'clients' (khách hàng).", words: [ {w:"clients", pos:"n", ipa:"ˈklaɪənts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'promptly' (kịp thời).", words: [ {w:"promptly", pos:"adv", ipa:"ˈprɒmptli"} ] }
  ]},
  64: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'managed', thì quá khứ đơn của 'manage'.", words: [ {w:"managed", pos:"v", ipa:"ˈmænɪdʒd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'multiple' + danh từ số nhiều 'deadlines' (nhiều hạn chót).", words: [ {w:"multiple", pos:"adj", ipa:"ˈmʌltɪpl"}, {w:"deadlines", pos:"n", ipa:"ˈdɛdlaɪnz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'week' (tuần này).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"week", pos:"n", ipa:"wiːk"} ] }
  ]},
  65: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'suggested', thì quá khứ đơn của 'suggest'.", words: [ {w:"suggested", pos:"v", ipa:"səˈdʒɛstɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'improvements' (cải tiến).", words: [ {w:"improvements", pos:"n", ipa:"ɪmˈpruːvmənts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + danh từ 'efficiency' (để tăng hiệu quả).", words: [ {w:"for", pos:"prep", ipa:"fə"}, {w:"efficiency", pos:"n", ipa:"ɪˈfɪʃənsi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  66: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', thì quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'mandatory' + danh từ 'training' (khóa đào tạo bắt buộc).", words: [ {w:"mandatory", pos:"adj", ipa:"ˈmændətəri"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'successfully' (thành công).", words: [ {w:"successfully", pos:"adv", ipa:"səkˈsɛsfəli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  67: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'attended', thì quá khứ đơn của 'attend'.", words: [ {w:"attended", pos:"v", ipa:"əˈtɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'an' + tính từ 'important' + danh từ chính 'briefing' (buổi giao ban quan trọng).", words: [ {w:"an", pos:"det", ipa:"ən"}, {w:"important", pos:"adj", ipa:"ɪmˈpɔːtənt"}, {w:"briefing", pos:"n", ipa:"ˈbriːfɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  68: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'communicated', thì quá khứ đơn của 'communicate'.", words: [ {w:"communicated", pos:"v", ipa:"kəˈmjuːnɪkeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'expectations' (kỳ vọng, yêu cầu).", words: [ {w:"expectations", pos:"n", ipa:"ˌɛkspɛkˈteɪʃənz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ chỉ cách thức, trạng từ chính 'clearly', 'very' nhấn mạnh (rất rõ ràng).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"clearly", pos:"adv", ipa:"ˈklɪəli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  69: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', thì quá khứ đơn của 'solve'.", words: [ {w:"solved", pos:"v", ipa:"sɒlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'technical' + danh từ số nhiều 'issues' (sự cố kỹ thuật).", words: [ {w:"technical", pos:"adj", ipa:"ˈtɛknɪkəl"}, {w:"issues", pos:"n", ipa:"ˈɪʃuːz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'independently' (độc lập).", words: [ {w:"independently", pos:"adv", ipa:"ˌɪndɪˈpɛndəntli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  70: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', thì quá khứ đơn của 'review'.", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjuːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ bổ nghĩa 'customer' + danh từ chính 'feedback' (phản hồi của khách hàng).", words: [ {w:"customer", pos:"n", ipa:"ˈkʌstəmə"}, {w:"feedback", pos:"n", ipa:"ˈfiːdbæk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'morning' (sáng nay).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"morning", pos:"n", ipa:"ˈmɔːrnɪŋ"} ] }
  ]},
  71: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'prepared', thì quá khứ đơn của 'prepare'.", words: [ {w:"prepared", pos:"v", ipa:"prɪˈpɛəd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'monthly' + danh từ số nhiều 'reports' (báo cáo hằng tháng).", words: [ {w:"monthly", pos:"adj", ipa:"ˈmʌnθli"}, {w:"reports", pos:"n", ipa:"rɪˈpɔːts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh từ 'lunch' (trước bữa trưa).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔː"}, {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] }
  ]},
  72: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'coordinated', thì quá khứ đơn của 'coordinate'.", words: [ {w:"coordinated", pos:"v", ipa:"kəʊˈɔːdɪneɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'activities' (các hoạt động).", words: [ {w:"activities", pos:"n", ipa:"ækˈtɪvətiz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ phạm vi, 'across' + danh từ số nhiều 'departments' (giữa các phòng ban).", words: [ {w:"across", pos:"prep", ipa:"əˈkrɒs"}, {w:"departments", pos:"n", ipa:"dɪˈpɑːtmənts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'effectively' (hiệu quả).", words: [ {w:"effectively", pos:"adv", ipa:"ɪˈfɛktɪvli"} ] }
  ]},
  73: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'responded to', quá khứ đơn của 'respond to' (trả lời), giới từ 'to' đi kèm động từ.", words: [ {w:"responded", pos:"v", ipa:"rɪˈspɒndɪd"}, {w:"to", pos:"prep", ipa:"tə"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'emails'.", words: [ {w:"emails", pos:"n", ipa:"ˈiːmeɪlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'throughout' + danh từ 'today' (suốt cả hôm nay).", words: [ {w:"throughout", pos:"prep", ipa:"θruːˈaʊt"}, {w:"today", pos:"n", ipa:"təˈdeɪ"} ] }
  ]},
  74: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'managed', thì quá khứ đơn của 'manage'.", words: [ {w:"managed", pos:"v", ipa:"ˈmænɪdʒd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ bổ nghĩa 'client' + danh từ số nhiều 'expectations' (kỳ vọng của khách hàng).", words: [ {w:"client", pos:"n", ipa:"ˈklaɪənt"}, {w:"expectations", pos:"n", ipa:"ˌɛkspɛkˈteɪʃənz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ chỉ cách thức, trạng từ chính 'well', 'very' nhấn mạnh (rất tốt).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"well", pos:"adv", ipa:"wɛl"} ] }
  ]},
  75: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'delivered', thì quá khứ đơn của 'deliver'.", words: [ {w:"delivered", pos:"v", ipa:"dɪˈlɪvəd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'presentation' (deliver a presentation = trình bày bài thuyết trình).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'successfully' (thành công).", words: [ {w:"successfully", pos:"adv", ipa:"səkˈsɛsfəli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  76: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'analyzed', thì quá khứ đơn của 'analyze'.", words: [ {w:"analyzed", pos:"v", ipa:"ˈænəlaɪzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ bổ nghĩa 'market' + danh từ số nhiều 'trends' (xu hướng thị trường).", words: [ {w:"market", pos:"n", ipa:"ˈmɑːkɪt"}, {w:"trends", pos:"n", ipa:"trɛndz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'last' + danh từ 'weekend' (cuối tuần trước).", words: [ {w:"last", pos:"det", ipa:"læst"}, {w:"weekend", pos:"n", ipa:"ˈwiːkɛnd"} ] }
  ]},
  77: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'handled', thì quá khứ đơn của 'handle'.", words: [ {w:"handled", pos:"v", ipa:"ˈhændəld"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'difficult' + danh từ số nhiều 'situations' (tình huống khó).", words: [ {w:"difficult", pos:"adj", ipa:"ˈdɪfɪkəlt"}, {w:"situations", pos:"n", ipa:"ˌsɪtʃuˈeɪʃənz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'professionally' (một cách chuyên nghiệp).", words: [ {w:"professionally", pos:"adv", ipa:"prəˈfɛʃənəli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  78: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'attended', thì quá khứ đơn của 'attend'.", words: [ {w:"attended", pos:"v", ipa:"əˈtɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ bổ nghĩa 'networking' + danh từ số nhiều 'events' (sự kiện kết nối).", words: [ {w:"networking", pos:"n", ipa:"ˈnɛtwɜːkɪŋ"}, {w:"events", pos:"n", ipa:"ɪˈvɛnts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ tần suất 'regularly' (thường xuyên).", words: [ {w:"regularly", pos:"adv", ipa:"ˈrɛɡjʊləli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'recently' (gần đây).", words: [ {w:"recently", pos:"adv", ipa:"ˈriːsəntli"} ] }
  ]},
  79: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', thì quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'administrative' + danh từ số nhiều 'tasks' (công việc hành chính).", words: [ {w:"administrative", pos:"adj", ipa:"ədˈmɪnɪstrətɪv"}, {w:"tasks", pos:"n", ipa:"tɑːsks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'morning' (sáng nay).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"morning", pos:"n", ipa:"ˈmɔːrnɪŋ"} ] }
  ]},
  80: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', thì quá khứ đơn của 'update'.", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ bổ nghĩa 'project' + danh từ số nhiều 'documents' (tài liệu dự án).", words: [ {w:"project", pos:"n", ipa:"ˈprɒdʒɛkt"}, {w:"documents", pos:"n", ipa:"ˈdɒkjəmənts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + danh từ số nhiều 'meetings' (sau các cuộc họp).", words: [ {w:"after", pos:"prep", ipa:"ˈɑːftə"}, {w:"meetings", pos:"n", ipa:"ˈmiːtɪŋz"} ] }
  ]},
  81: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', thì quá khứ đơn của 'review'.", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjuːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ bổ nghĩa 'performance' + danh từ số nhiều 'goals' (mục tiêu hiệu suất).", words: [ {w:"performance", pos:"n", ipa:"pəˈfɔːməns"}, {w:"goals", pos:"n", ipa:"ɡəʊlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + danh từ số nhiều 'supervisors' (với cấp trên).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"supervisors", pos:"n", ipa:"ˈsuːpəvaɪzəz"} ] }
  ]},
  82: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'prepared', quá khứ đơn của 'prepare' (prepare for = chuẩn bị cho).", words: [ {w:"prepared", pos:"v", ipa:"prɪˈpɛəd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'thoroughly' (kỹ lưỡng).", words: [ {w:"thoroughly", pos:"adv", ipa:"ˈθʌrəli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + cụm danh từ 'the interview' (cho buổi phỏng vấn).", words: [ {w:"for", pos:"prep", ipa:"fə"}, {w:"the", pos:"det", ipa:"ði"}, {w:"interview", pos:"n", ipa:"ˈɪntəvjuː"} ] }
  ]},
  83: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'managed', thì quá khứ đơn của 'manage'.", words: [ {w:"managed", pos:"v", ipa:"ˈmænɪdʒd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'resources' (nguồn lực).", words: [ {w:"resources", pos:"n", ipa:"rɪˈsɔːsɪz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'efficiently' (hiệu quả).", words: [ {w:"efficiently", pos:"adv", ipa:"ɪˈfɪʃəntli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'throughout' + danh từ số nhiều 'projects' (suốt các dự án).", words: [ {w:"throughout", pos:"prep", ipa:"θruːˈaʊt"}, {w:"projects", pos:"n", ipa:"ˈprɒdʒekts"} ] }
  ]},
  84: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'resolved', thì quá khứ đơn của 'resolve'.", words: [ {w:"resolved", pos:"v", ipa:"rɪˈzɒlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ bổ nghĩa 'customer' + danh từ số nhiều 'complaints' (khiếu nại của khách hàng).", words: [ {w:"customer", pos:"n", ipa:"ˈkʌstəmə"}, {w:"complaints", pos:"n", ipa:"kəmˈpleɪnts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ chỉ cách thức, trạng từ chính 'quickly', 'very' nhấn mạnh (rất nhanh).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"quickly", pos:"adv", ipa:"ˈkwɪkli"} ] }
  ]},
  85: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'contributed', quá khứ đơn của 'contribute' (đóng góp), ở đây không có tân ngữ.", words: [ {w:"contributed", pos:"v", ipa:"kənˈtrɪbjuːtɪd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'actively' (tích cực).", words: [ {w:"actively", pos:"adv", ipa:"ˈæktɪvli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' + cụm danh từ 'team discussions' (trong các buổi thảo luận nhóm).", words: [ {w:"during", pos:"prep", ipa:"ˈdjʊərɪŋ"}, {w:"team", pos:"n", ipa:"tiːm"}, {w:"discussions", pos:"n", ipa:"dɪˈskʌʃənz"} ] }
  ]},
  86: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'organized', thì quá khứ đơn của 'organize'.", words: [ {w:"organized", pos:"v", ipa:"ˈɔːɡənaɪzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ bổ nghĩa 'training' + danh từ số nhiều 'materials' (tài liệu đào tạo).", words: [ {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"materials", pos:"n", ipa:"məˈtɪəriəlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ đối tượng, 'for' + danh từ số nhiều 'employees' (cho nhân viên).", words: [ {w:"for", pos:"prep", ipa:"fə"}, {w:"employees", pos:"n", ipa:"ɪmˈplɔɪiːz"} ] }
  ]},
  87: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'communicated', thì quá khứ đơn của 'communicate'.", words: [ {w:"communicated", pos:"v", ipa:"kəˈmjuːnɪkeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ bổ nghĩa 'project' + danh từ số nhiều 'updates' (thông tin cập nhật dự án).", words: [ {w:"project", pos:"n", ipa:"ˈprɒdʒɛkt"}, {w:"updates", pos:"n", ipa:"ˈʌpdeɪts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ tần suất, 'every' + danh từ 'week' (hằng tuần).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"week", pos:"n", ipa:"wiːk"} ] }
  ]},
  88: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', thì quá khứ đơn của 'review'.", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjuːd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'contracts' (hợp đồng).", words: [ {w:"contracts", pos:"n", ipa:"ˈkɒntrækts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh động từ (V-ing) 'signing' (trước khi ký).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔː"}, {w:"signing", pos:"v", ipa:"ˈsaɪnɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  89: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'improved', thì quá khứ đơn của 'improve'.", words: [ {w:"improved", pos:"v", ipa:"ɪmˈpruːvd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'communication' (sự giao tiếp, trao đổi).", words: [ {w:"communication", pos:"n", ipa:"kəˌmjuːnɪˈkeɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ phạm vi, 'across' + cụm danh từ 'different teams' (giữa các nhóm khác nhau).", words: [ {w:"across", pos:"prep", ipa:"əˈkrɒs"}, {w:"different", pos:"adj", ipa:"ˈdɪfrənt"}, {w:"teams", pos:"n", ipa:"tiːmz"} ] }
  ]},
  90: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', thì quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ bổ nghĩa 'certification' + danh từ số nhiều 'requirements' (yêu cầu để lấy chứng chỉ).", words: [ {w:"certification", pos:"n", ipa:"ˌsɜːtɪfɪˈkeɪʃən"}, {w:"requirements", pos:"n", ipa:"rɪˈkwaɪəmənts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'last' + danh từ 'month' (tháng trước).", words: [ {w:"last", pos:"det", ipa:"læst"}, {w:"month", pos:"n", ipa:"mʌnθ"} ] }
  ]},
  91: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'attended', thì quá khứ đơn của 'attend'.", words: [ {w:"attended", pos:"v", ipa:"əˈtɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'professional development' (phát triển nghề nghiệp) bổ nghĩa cho danh từ chính 'workshops' (hội thảo).", words: [ {w:"professional", pos:"adj", ipa:"prəˈfɛʃənl"}, {w:"development", pos:"n", ipa:"dɪˈvɛləpmənt"}, {w:"workshops", pos:"n", ipa:"ˈwɜːkʃɒps"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'recently' (gần đây).", words: [ {w:"recently", pos:"adv", ipa:"ˈriːsəntli"} ] }
  ]},
  92: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'coordinated', thì quá khứ đơn của 'coordinate'.", words: [ {w:"coordinated", pos:"v", ipa:"kəʊˈɔːdɪneɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'schedules' (lịch làm việc).", words: [ {w:"schedules", pos:"n", ipa:"ˈʃedjuːlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + cụm danh từ 'multiple departments' (với nhiều phòng ban).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"multiple", pos:"adj", ipa:"ˈmʌltɪpl"}, {w:"departments", pos:"n", ipa:"dɪˈpɑːtmənts"} ] }
  ]},
  93: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'provided', thì quá khứ đơn của 'provide'.", words: [ {w:"provided", pos:"v", ipa:"prəˈvaɪdɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'support' (sự hỗ trợ).", words: [ {w:"support", pos:"n", ipa:"səˈpɔːt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' + cụm danh từ 'busy periods' (những giai đoạn bận rộn).", words: [ {w:"during", pos:"prep", ipa:"ˈdjʊərɪŋ"}, {w:"busy", pos:"adj", ipa:"ˈbɪzi"}, {w:"periods", pos:"n", ipa:"ˈpɪəriədz"} ] }
  ]},
  94: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'prepared', thì quá khứ đơn của 'prepare'.", words: [ {w:"prepared", pos:"v", ipa:"prɪˈpɛəd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ bổ nghĩa 'meeting' + danh từ số nhiều 'agendas' (chương trình họp).", words: [ {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"agendas", pos:"n", ipa:"əˈdʒɛndəz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ tần suất, 'every' + danh từ riêng 'Monday' (thứ Hai hằng tuần).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"Monday", pos:"n", ipa:"ˈmʌndeɪ"} ] }
  ]},
  95: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'maintained', thì quá khứ đơn của 'maintain'.", words: [ {w:"maintained", pos:"v", ipa:"meɪnˈteɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'productivity' (năng suất).", words: [ {w:"productivity", pos:"n", ipa:"ˌprɒdʌkˈtɪvɪti"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nhượng bộ, 'despite' + danh từ số nhiều 'challenges' (bất chấp khó khăn).", words: [ {w:"despite", pos:"prep", ipa:"dɪˈspaɪt"}, {w:"challenges", pos:"n", ipa:"ˈtʃælɪndʒɪz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  96: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', thì quá khứ đơn của 'review'.", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjuːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ bổ nghĩa 'company' + danh từ số nhiều 'procedures' (quy trình của công ty).", words: [ {w:"company", pos:"n", ipa:"ˈkʌmpəni"}, {w:"procedures", pos:"n", ipa:"prəˈsiːdʒəz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'carefully' (cẩn thận).", words: [ {w:"carefully", pos:"adv", ipa:"ˈkɛəfəli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  97: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'participated', quá khứ đơn của 'participate' (participate in = tham gia vào; ở đây 'actively' chen giữa).", words: [ {w:"participated", pos:"v", ipa:"pɑːˈtɪsɪpeɪtɪd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'actively' (tích cực).", words: [ {w:"actively", pos:"adv", ipa:"ˈæktɪvli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'in' + cụm danh từ 'brainstorming sessions' (các buổi động não).", words: [ {w:"in", pos:"prep", ipa:"ɪn"}, {w:"brainstorming", pos:"n", ipa:"ˈbreɪnstɔːmɪŋ"}, {w:"sessions", pos:"n", ipa:"ˈsɛʃənz"} ] }
  ]},
  98: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'achieved', thì quá khứ đơn của 'achieve'.", words: [ {w:"achieved", pos:"v", ipa:"əˈtʃiːvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'excellent' + danh từ số nhiều 'results' (kết quả xuất sắc).", words: [ {w:"excellent", pos:"adj", ipa:"ˈɛksələnt"}, {w:"results", pos:"n", ipa:"rɪˈzʌlts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'quarter' (quý này).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"quarter", pos:"n", ipa:"ˈkwɔːtə"} ] }
  ]},
  99: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'handled', thì quá khứ đơn của 'handle'.", words: [ {w:"handled", pos:"v", ipa:"ˈhændəld"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'additional' + danh từ số nhiều 'responsibilities' (trách nhiệm bổ sung).", words: [ {w:"additional", pos:"adj", ipa:"əˈdɪʃənl"}, {w:"responsibilities", pos:"n", ipa:"rɪˌspɒnsəˈbɪlətiz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ chỉ cách thức, trạng từ chính 'effectively', 'very' nhấn mạnh (rất hiệu quả).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"effectively", pos:"adv", ipa:"ɪˈfɛktɪvli"} ] }
  ]},
  100: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'gained', thì quá khứ đơn của 'gain'.", words: [ {w:"gained", pos:"v", ipa:"ɡeɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'valuable' + danh từ không đếm được 'experience' (kinh nghiệm quý báu).", words: [ {w:"valuable", pos:"adj", ipa:"ˈvæljuəbl"}, {w:"experience", pos:"n", ipa:"ɪkˈspɪəriəns"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ cách thức, 'through' + danh từ số nhiều 'projects' (qua các dự án).", words: [ {w:"through", pos:"prep", ipa:"θruː"}, {w:"projects", pos:"n", ipa:"ˈprɒdʒekts"} ] }
  ]},
  101: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'finished', thì quá khứ đơn (hành động đã xong).", words: [ {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'monthly' (hằng tháng) + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"monthly", pos:"adj", ipa:"ˈmʌnθli"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh từ 'lunch' (trước bữa trưa).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] }
  ]},
  102: { parts: [
    { role: "X", note: "Khác - 'Please' (vui lòng), làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'review' (xem xét), câu mệnh lệnh.", words: [ {w:"review", pos:"v", ipa:"rɪˈvju"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định 'this' + danh từ chính 'document'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"document", pos:"n", ipa:"ˈdɑkjəmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + V-ing 'signing' + tân ngữ 'it' (trước khi ký nó); 'it' chỉ 'this document'.", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"signing", pos:"v", ipa:"ˈsaɪnɪŋ"}, {w:"it", pos:"pron", ipa:"ɪt"} ] }
  ]},
  103: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We' trong dạng rút gọn 'We're' (= We are); 'are' là trợ động từ của thì tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - V-ing 'discussing', cùng 'are' tạo thì hiện tại tiếp diễn (đang làm).", words: [ {w:"discussing", pos:"v", ipa:"dɪˈskʌsɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'project' (bổ nghĩa) + danh từ chính 'timeline' (tiến độ).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"}, {w:"timeline", pos:"n", ipa:"ˈtaɪmˌlaɪn"} ] }
  ]},
  104: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', thì quá khứ đơn (hành động đã xong).", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'customer' (bổ nghĩa) + danh từ chính 'survey' (khảo sát).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"survey", pos:"n", ipa:"ˈsɝveɪ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ cách thức, 'without' + danh từ số nhiều 'mistakes' (không mắc lỗi).", words: [ {w:"without", pos:"prep", ipa:"wɪˈðaʊt"}, {w:"mistakes", pos:"n", ipa:"mɪˈsteɪks"} ] }
  ]},
  105: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - trợ động từ 'has' + trạng từ 'already' (đã... rồi) + quá khứ phân từ 'updated', thì hiện tại hoàn thành.", words: [ {w:"has", pos:"aux", ipa:"hæz"}, {w:"already", pos:"adv", ipa:"ɔlˈrɛdi"}, {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'shared' (dùng chung, phân từ quá khứ) + danh từ chính 'calendar'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"shared", pos:"adj", ipa:"ʃɛrd"}, {w:"calendar", pos:"n", ipa:"ˈkæləndər"} ] }
  ]},
  106: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'manager' (quản lý).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'asked for' (yêu cầu), quá khứ đơn; 'for' là giới từ đi kèm động từ.", words: [ {w:"asked", pos:"v", ipa:"æskt"}, {w:"for", pos:"prep", ipa:"fɔr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'quick' + danh từ 'progress' (bổ nghĩa) + danh từ chính 'update' (bản cập nhật tiến độ).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"quick", pos:"adj", ipa:"kwɪk"}, {w:"progress", pos:"n", ipa:"ˈprɑɡrɛs"}, {w:"update", pos:"n", ipa:"ˈʌpˌdeɪt"} ] }
  ]},
  107: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'customer' (khách hàng).", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'appreciated', thì quá khứ đơn (hành động đã xong).", words: [ {w:"appreciated", pos:"v", ipa:"əˈpriʃiˌeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'our' + tính từ 'fast' + danh từ chính 'response' (phản hồi).", words: [ {w:"our", pos:"det", ipa:"aʊr"}, {w:"fast", pos:"adj", ipa:"fæst"}, {w:"response", pos:"n", ipa:"rɪˈspɑns"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  108: { parts: [
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu 'Can' đứng đầu câu hỏi (đảo ngữ), nêu lời đề nghị/xin phép.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you', đứng sau động từ khuyết thiếu trong câu hỏi.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu không 'to' 'explain' (giải thích) sau động từ khuyết thiếu.", words: [ {w:"explain", pos:"v", ipa:"ɪkˈspleɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'procedure' (quy trình).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"nu"}, {w:"procedure", pos:"n", ipa:"prəˈsidʒər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ tần suất 'again' (lại, một lần nữa).", words: [ {w:"again", pos:"adv", ipa:"əˈɡɛn"} ] }
  ]},
  109: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'Our' + danh từ chính 'team' (nhóm).", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"team", pos:"n", ipa:"tim"} ] },
    { role: "V", note: "Động từ (verb) - 'reached', thì quá khứ đơn (hành động đã xong).", words: [ {w:"reached", pos:"v", ipa:"ritʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ 'project' (bổ nghĩa) + danh từ chính 'milestone' (cột mốc), 'every' đi với danh từ số ít.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"}, {w:"milestone", pos:"n", ipa:"ˈmaɪlˌstoʊn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'successfully' (thành công).", words: [ {w:"successfully", pos:"adv", ipa:"səkˈsɛsfəli"} ] }
  ]},
  110: { parts: [
    { role: "X", note: "Khác - 'Please' (vui lòng), làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'save' (lưu), câu mệnh lệnh.", words: [ {w:"save", pos:"v", ipa:"seɪv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'your' + danh từ số nhiều 'changes' (các thay đổi).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"changes", pos:"n", ipa:"ˈtʃeɪndʒɪz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + V-ing 'closing' + tân ngữ 'everything' (trước khi đóng mọi thứ).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"closing", pos:"v", ipa:"ˈkloʊzɪŋ"}, {w:"everything", pos:"pron", ipa:"ˈɛvriˌθɪŋ"} ] }
  ]},
  111: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'received', thì quá khứ đơn (hành động đã xong).", words: [ {w:"received", pos:"v", ipa:"rɪˈsivd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'helpful' (hữu ích) + danh từ không đếm được 'feedback'.", words: [ {w:"helpful", pos:"adj", ipa:"ˈhɛlpfəl"}, {w:"feedback", pos:"n", ipa:"ˈfidˌbæk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + 'the' + danh từ 'presentation' (bài thuyết trình).", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"} ] }
  ]},
  112: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She' trong dạng rút gọn 'She's' (= She is); 'is' là trợ động từ của thì tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - V-ing 'preparing', cùng 'is' tạo thì hiện tại tiếp diễn (đang làm).", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'materials' (tài liệu).", words: [ {w:"materials", pos:"n", ipa:"məˈtɪriəlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + sở hữu cách 'tomorrow's' + danh từ 'workshop' (buổi tập huấn ngày mai).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"workshop", pos:"n", ipa:"ˈwɝkˌʃɑp"} ] }
  ]},
  113: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', thì quá khứ đơn (hành động đã xong).", words: [ {w:"solved", pos:"v", ipa:"sɑlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'printing' (in ấn, bổ nghĩa) + danh từ chính 'issue' (sự cố).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"printing", pos:"n", ipa:"ˈprɪntɪŋ"}, {w:"issue", pos:"n", ipa:"ˈɪʃu"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'within' (trong vòng) + danh từ số nhiều 'minutes'.", words: [ {w:"within", pos:"prep", ipa:"wɪˈðɪn"}, {w:"minutes", pos:"n", ipa:"ˈmɪnəts"} ] }
  ]},
  114: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'need' + 'to' + động từ nguyên mẫu 'finish' (need to + V = cần làm gì).", words: [ {w:"need", pos:"v", ipa:"nid"}, {w:"to", pos:"part", ipa:"tə"}, {w:"finish", pos:"v", ipa:"ˈfɪnɪʃ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định 'this' + danh từ chính 'assignment' (nhiệm vụ).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"assignment", pos:"n", ipa:"əˈsaɪnmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  115: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'meeting' (cuộc họp).", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] },
    { role: "V", note: "Động từ (verb) - 'started', thì quá khứ đơn (hành động đã xong).", words: [ {w:"started", pos:"v", ipa:"ˈstɑrtɪd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, trạng từ 'exactly' (chính xác) + 'on schedule' (đúng lịch).", words: [ {w:"exactly", pos:"adv", ipa:"ɪɡˈzæktli"}, {w:"on", pos:"prep", ipa:"ɑn"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] }
  ]},
  116: { parts: [
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu 'Could' đứng đầu câu hỏi (đảo ngữ), nêu lời đề nghị/xin phép.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you', đứng sau động từ khuyết thiếu trong câu hỏi.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu không 'to' 'send' (gửi) sau động từ khuyết thiếu.", words: [ {w:"send", pos:"v", ipa:"sɛnd"} ] },
    { role: "O", note: "Tân ngữ gián tiếp (indirect object) - đại từ tân ngữ 'me' (người nhận).", words: [ {w:"me", pos:"pron", ipa:"mi"} ] },
    { role: "O", note: "Tân ngữ trực tiếp (direct object) - cụm danh từ, 'the' + tính từ so sánh nhất 'latest' (mới nhất) + danh từ chính 'version'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"latest", pos:"adj", ipa:"ˈleɪtɪst"}, {w:"version", pos:"n", ipa:"ˈvɝʒən"} ] }
  ]},
  117: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'coworker' (đồng nghiệp).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'handled', thì quá khứ đơn (hành động đã xong).", words: [ {w:"handled", pos:"v", ipa:"ˈhændəld"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'customer' (bổ nghĩa) + danh từ chính 'complaint' (khiếu nại).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"complaint", pos:"n", ipa:"kəmˈpleɪnt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'professionally' (một cách chuyên nghiệp).", words: [ {w:"professionally", pos:"adv", ipa:"prəˈfɛʃənəli"} ] }
  ]},
  118: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'interviewer' (người phỏng vấn).", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"interviewer", pos:"n", ipa:"ˈɪntərˌvjuər"} ] },
    { role: "V", note: "Động từ (verb) - 'asked', thì quá khứ đơn (hành động đã xong).", words: [ {w:"asked", pos:"v", ipa:"æskt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'several' (vài, nhiều) + tính từ 'practical' (thực tế) + danh từ số nhiều 'questions'.", words: [ {w:"several", pos:"det", ipa:"ˈsɛvərəl"}, {w:"practical", pos:"adj", ipa:"ˈpræktɪkəl"}, {w:"questions", pos:"n", ipa:"ˈkwɛstʃənz"} ] }
  ]},
  119: { parts: [
    { role: "X", note: "Khác - 'Please' (vui lòng), làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'remember' + 'to' + động từ nguyên mẫu 'bring' (remember to + V = nhớ phải làm gì), câu mệnh lệnh.", words: [ {w:"remember", pos:"v", ipa:"rɪˈmɛmbər"}, {w:"to", pos:"part", ipa:"tə"}, {w:"bring", pos:"v", ipa:"brɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'your' + danh từ chính 'laptop'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"laptop", pos:"n", ipa:"ˈlæpˌtɑp"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'tomorrow' (ngày mai).", words: [ {w:"tomorrow", pos:"adv", ipa:"təˈmɑroʊ"} ] }
  ]},
  120: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need' (cần), thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'more' (thêm) + danh từ không đếm được 'time'.", words: [ {w:"more", pos:"det", ipa:"mɔr"}, {w:"time", pos:"n", ipa:"taɪm"} ] },
    { role: "X", note: "Khác - cụm động từ nguyên mẫu có 'to' (to-infinitive) bổ nghĩa cho 'time': to + 'check' + tân ngữ 'everything' (để kiểm tra mọi thứ).", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"check", pos:"v", ipa:"tʃɛk"}, {w:"everything", pos:"pron", ipa:"ˈɛvriˌθɪŋ"} ] }
  ]},
  121: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'organized', thì quá khứ đơn (hành động đã xong).", words: [ {w:"organized", pos:"v", ipa:"ˈɔrɡəˌnaɪzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'all the' (toàn bộ) + danh từ 'training' (bổ nghĩa) + danh từ số nhiều 'materials'.", words: [ {w:"all", pos:"det", ipa:"ɔl"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"materials", pos:"n", ipa:"məˈtɪriəlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'carefully' (cẩn thận).", words: [ {w:"carefully", pos:"adv", ipa:"ˈkɛrfəli"} ] }
  ]},
  122: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'arrived', thì quá khứ đơn (hành động đã xong).", words: [ {w:"arrived", pos:"v", ipa:"əˈraɪvd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'early' (sớm).", words: [ {w:"early", pos:"adv", ipa:"ˈɝli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + 'the' + danh từ 'client' (bổ nghĩa) + danh từ chính 'meeting'.", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"client", pos:"n", ipa:"ˈklaɪənt"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] }
  ]},
  123: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We' trong dạng rút gọn 'We're' (= We are); 'are' là trợ động từ của thì tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - V-ing 'planning', cùng 'are' tạo thì hiện tại tiếp diễn (đang làm).", words: [ {w:"planning", pos:"v", ipa:"ˈplænɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'next month's' (của tháng sau) + danh từ 'work' (bổ nghĩa) + danh từ chính 'schedule'.", words: [ {w:"next", pos:"adj", ipa:"nɛkst"}, {w:"month's", pos:"n", ipa:"mʌnθs"}, {w:"work", pos:"n", ipa:"wɝk"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] }
  ]},
  124: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'supervisor' (trưởng nhóm).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"supervisor", pos:"n", ipa:"ˈsupərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'approved', thì quá khứ đơn (hành động đã xong).", words: [ {w:"approved", pos:"v", ipa:"əˈpruvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'updated' (đã cập nhật, phân từ quá khứ) + danh từ chính 'proposal' (đề xuất).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"updated", pos:"adj", ipa:"ʌpˈdeɪtɪd"}, {w:"proposal", pos:"n", ipa:"prəˈpoʊzəl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'immediately' (ngay lập tức).", words: [ {w:"immediately", pos:"adv", ipa:"ɪˈmidiətli"} ] }
  ]},
  125: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'office' (văn phòng).", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - to be 'was', quá khứ đơn, nối chủ ngữ với tính từ.", words: [ {w:"was", pos:"v", ipa:"wəz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, trạng từ 'unusually' (bất thường) bổ nghĩa cho tính từ 'quiet' (yên tĩnh).", words: [ {w:"unusually", pos:"adv", ipa:"ʌnˈjuʒuəli"}, {w:"quiet", pos:"adj", ipa:"ˈkwaɪət"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'morning' (sáng nay).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"morning", pos:"n", ipa:"ˈmɔrnɪŋ"} ] }
  ]},
  126: { parts: [
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu 'Can' đứng đầu câu hỏi (đảo ngữ), nêu lời đề nghị/xin phép.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'we', đứng sau động từ khuyết thiếu trong câu hỏi.", words: [ {w:"we", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu không 'to' 'discuss' (thảo luận) sau động từ khuyết thiếu.", words: [ {w:"discuss", pos:"v", ipa:"dɪˈskʌs"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'your' + danh từ số nhiều 'suggestions' (đề xuất).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"suggestions", pos:"n", ipa:"səɡˈdʒɛstʃənz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + danh từ 'lunch' (sau bữa trưa).", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] }
  ]},
  127: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', thì quá khứ đơn (hành động đã xong).", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'installation' (việc lắp đặt).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"installation", pos:"n", ipa:"ˌɪnstəˈleɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'ahead of' + danh từ 'schedule' (ahead of schedule = sớm hơn kế hoạch).", words: [ {w:"ahead", pos:"adv", ipa:"əˈhɛd"}, {w:"of", pos:"prep", ipa:"əv"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] }
  ]},
  128: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'Our' + danh từ chính 'receptionist' (lễ tân).", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"receptionist", pos:"n", ipa:"rɪˈsɛpʃənɪst"} ] },
    { role: "V", note: "Động từ (verb) - 'welcomed', thì quá khứ đơn (hành động đã xong).", words: [ {w:"welcomed", pos:"v", ipa:"ˈwɛlkəmd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'guest' (vị khách).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"guest", pos:"n", ipa:"ɡɛst"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'warmly' (nồng nhiệt).", words: [ {w:"warmly", pos:"adv", ipa:"ˈwɔrmli"} ] }
  ]},
  129: { parts: [
    { role: "X", note: "Khác - 'Please' (vui lòng), làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ ghép 'double-check' (kiểm tra lại), câu mệnh lệnh.", words: [ {w:"double-check", pos:"v", ipa:"ˈdʌbəl tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'meeting' + danh từ 'invitation' (bổ nghĩa) + danh từ chính 'list' (danh sách khách mời cuộc họp).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"invitation", pos:"n", ipa:"ˌɪnvəˈteɪʃən"}, {w:"list", pos:"n", ipa:"lɪst"} ] }
  ]},
  130: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot' (quá khứ của forget) + 'to' + động từ nguyên mẫu 'attach' (forget to + V = quên làm gì).", words: [ {w:"forgot", pos:"v", ipa:"fərˈɡɑt"}, {w:"to", pos:"part", ipa:"tə"}, {w:"attach", pos:"v", ipa:"əˈtætʃ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'important' + danh từ chính 'document'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"important", pos:"adj", ipa:"ɪmˈpɔrtənt"}, {w:"document", pos:"n", ipa:"ˈdɑkjəmənt"} ] }
  ]},
  131: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She' trong dạng rút gọn 'She's' (= She is); 'is' là trợ động từ của thì tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - V-ing 'answering', cùng 'is' tạo thì hiện tại tiếp diễn (đang làm).", words: [ {w:"answering", pos:"v", ipa:"ˈænsərɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ 'customer' (bổ nghĩa) + danh từ số nhiều 'questions'.", words: [ {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"questions", pos:"n", ipa:"ˈkwɛstʃənz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ phương tiện, 'through' (qua) + danh từ 'email'.", words: [ {w:"through", pos:"prep", ipa:"θru"}, {w:"email", pos:"n", ipa:"ˈiˌmeɪl"} ] }
  ]},
  132: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', thì quá khứ đơn (hành động đã xong).", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'online' (trực tuyến) + danh từ chính 'training' (khóa đào tạo).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"online", pos:"adj", ipa:"ˌɑnˈlaɪn"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'successfully' (thành công).", words: [ {w:"successfully", pos:"adv", ipa:"səkˈsɛsfəli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  133: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - trợ động từ 'have' + quá khứ phân từ 'scheduled' (lên lịch), thì hiện tại hoàn thành.", words: [ {w:"have", pos:"aux", ipa:"hæv"}, {w:"scheduled", pos:"v", ipa:"ˈskɛdʒuld"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (thêm một) + danh từ 'team' (bổ nghĩa) + danh từ chính 'discussion'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"team", pos:"n", ipa:"tim"}, {w:"discussion", pos:"n", ipa:"dɪˈskʌʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'tomorrow' (ngày mai).", words: [ {w:"tomorrow", pos:"adv", ipa:"təˈmɑroʊ"} ] }
  ]},
  134: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'desk' (bàn làm việc).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"desk", pos:"n", ipa:"dɛsk"} ] },
    { role: "V", note: "Động từ (verb) - động từ nối 'became' (quá khứ của become = trở nên).", words: [ {w:"became", pos:"v", ipa:"bɪˈkeɪm"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, 'much' (nhiều) nhấn mạnh tính từ so sánh hơn 'cleaner' (gọn gàng hơn).", words: [ {w:"much", pos:"adv", ipa:"mʌtʃ"}, {w:"cleaner", pos:"adj", ipa:"ˈklinər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + V-ing 'organizing' (danh động từ sau giới từ: sau khi sắp xếp).", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"organizing", pos:"v", ipa:"ˈɔrɡəˌnaɪzɪŋ"} ] }
  ]},
  135: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'customer' (khách hàng).", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'requested', thì quá khứ đơn (hành động đã xong).", words: [ {w:"requested", pos:"v", ipa:"rɪˈkwɛstɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ so sánh hơn 'faster' + danh từ 'delivery' (bổ nghĩa) + danh từ chính 'time'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"faster", pos:"adj", ipa:"ˈfæstər"}, {w:"delivery", pos:"n", ipa:"dɪˈlɪvəri"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  136: { parts: [
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu 'Can' đứng đầu câu hỏi (đảo ngữ), nêu lời đề nghị/xin phép.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I', đứng sau động từ khuyết thiếu trong câu hỏi.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu không 'to' 'leave' (rời đi, ra về) sau động từ khuyết thiếu.", words: [ {w:"leave", pos:"v", ipa:"liv"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + V-ing 'finishing' + tân ngữ 'this task' (sau khi hoàn thành nhiệm vụ này).", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"finishing", pos:"v", ipa:"ˈfɪnɪʃɪŋ"}, {w:"this", pos:"det", ipa:"ðɪs"}, {w:"task", pos:"n", ipa:"tæsk"} ] }
  ]},
  137: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'Our' + danh từ chính 'meeting' (cuộc họp).", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] },
    { role: "V", note: "Động từ (verb) - 'covered', thì quá khứ đơn (hành động đã xong).", words: [ {w:"covered", pos:"v", ipa:"ˈkʌvərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'several' + tính từ 'important' + danh từ số nhiều 'topics' (chủ đề).", words: [ {w:"several", pos:"det", ipa:"ˈsɛvərəl"}, {w:"important", pos:"adj", ipa:"ɪmˈpɔrtənt"}, {w:"topics", pos:"n", ipa:"ˈtɑpɪks"} ] }
  ]},
  138: { parts: [
    { role: "X", note: "Khác - 'Please' (vui lòng), làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'print' (in), câu mệnh lệnh.", words: [ {w:"print", pos:"v", ipa:"prɪnt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, số từ 'two' + tính từ 'additional' (thêm) + danh từ số nhiều 'copies' (bản sao).", words: [ {w:"two", pos:"det", ipa:"tu"}, {w:"additional", pos:"adj", ipa:"əˈdɪʃənəl"}, {w:"copies", pos:"n", ipa:"ˈkɑpiz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'for' + đại từ 'everyone' (cho mọi người).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] }
  ]},
  139: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', thì quá khứ đơn (hành động đã xong).", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'contact' (bổ nghĩa) + danh từ không đếm được 'information' (thông tin liên hệ).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"contact", pos:"n", ipa:"ˈkɑnˌtækt"}, {w:"information", pos:"n", ipa:"ˌɪnfərˈmeɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'morning' (sáng nay).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"morning", pos:"n", ipa:"ˈmɔrnɪŋ"} ] }
  ]},
  140: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She' trong dạng rút gọn 'She's' (= She is); 'is' là trợ động từ của thì tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - V-ing 'writing', cùng 'is' tạo thì hiện tại tiếp diễn (đang làm).", words: [ {w:"writing", pos:"v", ipa:"ˈraɪtɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'summary' (bản tóm tắt).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"summary", pos:"n", ipa:"ˈsʌməri"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + sở hữu cách 'today's' + danh từ 'meeting' (cuộc họp hôm nay).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] }
  ]},
  141: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'checked', thì quá khứ đơn (hành động đã xong).", words: [ {w:"checked", pos:"v", ipa:"tʃɛkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'detail' (chi tiết).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"detail", pos:"n", ipa:"dɪˈteɪl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + V-ing 'submitting' + tân ngữ 'everything' (trước khi nộp mọi thứ).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"submitting", pos:"v", ipa:"səbˈmɪtɪŋ"}, {w:"everything", pos:"pron", ipa:"ˈɛvriˌθɪŋ"} ] }
  ]},
  142: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We' trong dạng rút gọn 'We're' (= We are); 'are' là trợ động từ của thì tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - V-ing 'reviewing', cùng 'are' tạo thì hiện tại tiếp diễn (đang làm).", words: [ {w:"reviewing", pos:"v", ipa:"rɪˈvjuɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ 'customer' (bổ nghĩa) + danh từ số nhiều 'comments' (ý kiến).", words: [ {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"comments", pos:"n", ipa:"ˈkɑmɛnts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'together' (cùng nhau).", words: [ {w:"together", pos:"adv", ipa:"təˈɡɛðər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now' (bây giờ).", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  143: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'manager' (quản lý).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'thanked', thì quá khứ đơn (hành động đã xong).", words: [ {w:"thanked", pos:"v", ipa:"θæŋkt"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everyone' (mọi người).", words: [ {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ lý do, 'for' + tính từ sở hữu 'their' + danh từ 'efforts' (thank sb for sth = cảm ơn ai vì điều gì).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"their", pos:"det", ipa:"ðɛr"}, {w:"efforts", pos:"n", ipa:"ˈɛfərts"} ] }
  ]},
  144: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ 'office' (bổ nghĩa) + danh từ chính 'printer' (máy in văn phòng).", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"} ] },
    { role: "V", note: "Động từ (verb) - trạng từ 'finally' (cuối cùng) + 'started' (quá khứ đơn) + V-ing 'working' (start + V-ing = bắt đầu làm gì).", words: [ {w:"finally", pos:"adv", ipa:"ˈfaɪnəli"}, {w:"started", pos:"v", ipa:"ˈstɑrtɪd"}, {w:"working", pos:"v", ipa:"ˈwɝkɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ tần suất 'again' (lại, trở lại).", words: [ {w:"again", pos:"adv", ipa:"əˈɡɛn"} ] }
  ]},
  145: { parts: [
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu 'Could' đứng đầu câu hỏi (đảo ngữ), nêu lời đề nghị/xin phép.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you', đứng sau động từ khuyết thiếu trong câu hỏi.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu không 'to' 'join' (tham gia) sau động từ khuyết thiếu.", words: [ {w:"join", pos:"v", ipa:"dʒɔɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'online' + danh từ chính 'meeting'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"online", pos:"adj", ipa:"ˌɑnˈlaɪn"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'later' (sau, lát nữa).", words: [ {w:"later", pos:"adv", ipa:"ˈleɪtər"} ] }
  ]},
  146: { parts: [
    { role: "X", note: "Khác - 'Please' (vui lòng), làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'keep' (giữ), câu mệnh lệnh.", words: [ {w:"keep", pos:"v", ipa:"kip"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'your' + danh từ chính 'desk'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"desk", pos:"n", ipa:"dɛsk"} ] },
    { role: "C", note: "Bổ ngữ cho tân ngữ (object complement) - tính từ 'organized' (ngăn nắp); keep sth + adj = giữ cái gì ở trạng thái nào.", words: [ {w:"organized", pos:"adj", ipa:"ˈɔrɡəˌnaɪzd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ tần suất, 'every' + danh từ 'day' (mỗi ngày).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"day", pos:"n", ipa:"deɪ"} ] }
  ]},
  147: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', thì quá khứ đơn (hành động đã xong).", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'all' + tính từ sở hữu 'my' + tính từ 'assigned' (được giao, phân từ quá khứ) + danh từ số nhiều 'tasks'.", words: [ {w:"all", pos:"det", ipa:"ɔl"}, {w:"my", pos:"det", ipa:"maɪ"}, {w:"assigned", pos:"adj", ipa:"əˈsaɪnd"}, {w:"tasks", pos:"n", ipa:"tæsks"} ] }
  ]},
  148: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'shared', thì quá khứ đơn (hành động đã xong).", words: [ {w:"shared", pos:"v", ipa:"ʃɛrd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'useful' (hữu ích) + danh từ số nhiều 'ideas'.", words: [ {w:"useful", pos:"adj", ipa:"ˈjusfəl"}, {w:"ideas", pos:"n", ipa:"aɪˈdiəz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' (trong suốt) + 'the' + danh từ 'discussion'.", words: [ {w:"during", pos:"prep", ipa:"ˈdʊrɪŋ"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"discussion", pos:"n", ipa:"dɪˈskʌʃən"} ] }
  ]},
  149: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'prepared', thì quá khứ đơn (hành động đã xong).", words: [ {w:"prepared", pos:"v", ipa:"prɪˈpɛrd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'conference' (bổ nghĩa) + danh từ chính 'room' (conference room = phòng họp).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"conference", pos:"n", ipa:"ˈkɑnfərəns"}, {w:"room", pos:"n", ipa:"rum"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + đại từ 'everyone' (trước mọi người).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] }
  ]},
  150: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We' trong dạng rút gọn 'We're' (= We are); 'are' là trợ động từ của thì tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - V-ing 'waiting' + giới từ 'for' (wait for = chờ), thì hiện tại tiếp diễn.", words: [ {w:"waiting", pos:"v", ipa:"ˈweɪtɪŋ"}, {w:"for", pos:"prep", ipa:"fɔr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + sở hữu cách 'customer's' + danh từ 'confirmation' (bổ nghĩa) + danh từ chính 'email' (email xác nhận).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer's", pos:"n", ipa:"ˈkʌstəmərz"}, {w:"confirmation", pos:"n", ipa:"ˌkɑnfərˈmeɪʃən"}, {w:"email", pos:"n", ipa:"ˈiˌmeɪl"} ] }
  ]},
  151: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'coworker' (đồng nghiệp).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'explained', thì quá khứ đơn (hành động đã xong).", words: [ {w:"explained", pos:"v", ipa:"ɪkˈspleɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'process' (quy trình).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"process", pos:"n", ipa:"ˈprɑsɛs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ chỉ cách thức, 'very' (rất) bổ nghĩa cho 'clearly' (rõ ràng).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"clearly", pos:"adv", ipa:"ˈklɪrli"} ] }
  ]},
  152: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'report' (báo cáo).", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] },
    { role: "V", note: "Động từ (verb) - động từ nối 'looks' (trông có vẻ), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"looks", pos:"v", ipa:"lʊks"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, 'much' nhấn mạnh tính từ so sánh hơn 'better' (tốt hơn nhiều).", words: [ {w:"much", pos:"adv", ipa:"mʌtʃ"}, {w:"better", pos:"adj", ipa:"ˈbɛtər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + V-ing 'editing' (danh động từ sau giới từ: sau khi chỉnh sửa).", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"editing", pos:"v", ipa:"ˈɛdətɪŋ"} ] }
  ]},
  153: { parts: [
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu 'Can' đứng đầu câu hỏi (đảo ngữ), nêu lời đề nghị/xin phép.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you', đứng sau động từ khuyết thiếu trong câu hỏi.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu không 'to' 'update' (cập nhật) sau động từ khuyết thiếu.", words: [ {w:"update", pos:"v", ipa:"ʌpˈdeɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'shared' (dùng chung) + danh từ chính 'spreadsheet' (bảng tính).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"shared", pos:"adj", ipa:"ʃɛrd"}, {w:"spreadsheet", pos:"n", ipa:"ˈsprɛdˌʃit"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  154: { parts: [
    { role: "X", note: "Khác - 'Please' (vui lòng), làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'complete' (hoàn thành), câu mệnh lệnh.", words: [ {w:"complete", pos:"v", ipa:"kəmˈplit"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'application' (đơn đăng ký).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"application", pos:"n", ipa:"ˌæpləˈkeɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh từ riêng 'Friday' (trước thứ Sáu).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"Friday", pos:"n", ipa:"ˈfraɪdeɪ"} ] }
  ]},
  155: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'received', thì quá khứ đơn (hành động đã xong).", words: [ {w:"received", pos:"v", ipa:"rɪˈsivd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (thêm một) + danh từ 'interview' (bổ nghĩa) + danh từ chính 'invitation' (lời mời).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"}, {w:"invitation", pos:"n", ipa:"ˌɪnvəˈteɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  156: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She' trong dạng rút gọn 'She's' (= She is); 'is' là trợ động từ của thì tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - V-ing 'preparing', cùng 'is' tạo thì hiện tại tiếp diễn (đang làm).", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'monthly' + danh từ 'performance' (kết quả làm việc, bổ nghĩa) + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"monthly", pos:"adj", ipa:"ˈmʌnθli"}, {w:"performance", pos:"n", ipa:"pərˈfɔrməns"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] }
  ]},
  157: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'called', thì quá khứ đơn (hành động đã xong).", words: [ {w:"called", pos:"v", ipa:"kɔld"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'customer'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "A", note: "Trạng ngữ chỉ mục đích (adverbial of purpose) - 'to' + động từ nguyên mẫu 'confirm' + tân ngữ 'details' (để xác nhận chi tiết).", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"confirm", pos:"v", ipa:"kənˈfɝm"}, {w:"details", pos:"n", ipa:"dɪˈteɪlz"} ] }
  ]},
  158: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', thì quá khứ đơn (hành động đã xong).", words: [ {w:"solved", pos:"v", ipa:"sɑlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'computer' (bổ nghĩa) + danh từ chính 'issue' (sự cố).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"computer", pos:"n", ipa:"kəmˈpjutər"}, {w:"issue", pos:"n", ipa:"ˈɪʃu"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'together' (cùng nhau).", words: [ {w:"together", pos:"adv", ipa:"təˈɡɛðər"} ] }
  ]},
  159: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'supervisor' (trưởng nhóm).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"supervisor", pos:"n", ipa:"ˈsupərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'encouraged', thì quá khứ đơn (hành động đã xong).", words: [ {w:"encouraged", pos:"v", ipa:"ɪnˈkɝɪdʒd"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everyone' (mọi người).", words: [ {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] },
    { role: "C", note: "Bổ ngữ cho tân ngữ (object complement) - 'to' + động từ nguyên mẫu 'participate' (encourage sb to + V = khuyến khích ai làm gì).", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"participate", pos:"v", ipa:"pɑrˈtɪsəˌpeɪt"} ] }
  ]},
  160: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'office' (văn phòng).", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - động từ nối 'became' (quá khứ của become = trở nên).", words: [ {w:"became", pos:"v", ipa:"bɪˈkeɪm"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ so sánh hơn 'busier' (bận rộn hơn, busy → busier).", words: [ {w:"busier", pos:"adj", ipa:"ˈbɪziər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + danh từ 'lunchtime' (sau giờ ăn trưa).", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"lunchtime", pos:"n", ipa:"ˈlʌntʃˌtaɪm"} ] }
  ]},
  161: { parts: [
    { role: "X", note: "Khác - 'Please' (vui lòng), làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'check' (kiểm tra), câu mệnh lệnh.", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'your' + danh từ chính 'email'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"email", pos:"n", ipa:"ˈiˌmeɪl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + V-ing 'leaving' (danh động từ sau giới từ: trước khi rời đi, ra về).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"leaving", pos:"v", ipa:"ˈlivɪŋ"} ] }
  ]},
  162: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need' (cần), thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ chính 'copy' + cụm giới từ 'of this contract' bổ nghĩa (một bản nữa của hợp đồng này).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"copy", pos:"n", ipa:"ˈkɑpi"}, {w:"of", pos:"prep", ipa:"əv"}, {w:"this", pos:"det", ipa:"ðɪs"}, {w:"contract", pos:"n", ipa:"ˈkɑntrækt"} ] }
  ]},
  163: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'attended', thì quá khứ đơn (hành động đã xong).", words: [ {w:"attended", pos:"v", ipa:"əˈtɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'safety' (an toàn, bổ nghĩa) + danh từ chính 'training'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"safety", pos:"n", ipa:"ˈseɪfti"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  164: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', thì quá khứ đơn (hành động đã xong).", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'customer' (bổ nghĩa) + danh từ số nhiều 'records' (hồ sơ).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"records", pos:"n", ipa:"ˈrɛkərdz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'afternoon' (chiều nay).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"afternoon", pos:"n", ipa:"ˌæftərˈnun"} ] }
  ]},
  165: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We' trong dạng rút gọn 'We're' (= We are); 'are' là trợ động từ của thì tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - V-ing 'discussing', cùng 'are' tạo thì hiện tại tiếp diễn (đang làm).", words: [ {w:"discussing", pos:"v", ipa:"dɪˈskʌsɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'possible' (khả thi) + danh từ số nhiều 'solutions' (giải pháp).", words: [ {w:"possible", pos:"adj", ipa:"ˈpɑsəbəl"}, {w:"solutions", pos:"n", ipa:"səˈluʃənz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + tính từ sở hữu 'our' + danh từ 'manager' (cùng với quản lý).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"our", pos:"det", ipa:"aʊr"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] }
  ]},
  166: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'teammate' (đồng đội).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"teammate", pos:"n", ipa:"ˈtimˌmeɪt"} ] },
    { role: "V", note: "Động từ (verb) - 'finished', thì quá khứ đơn (hành động đã xong).", words: [ {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'presentation' (bổ nghĩa) + danh từ số nhiều 'slides' (trang trình chiếu).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"}, {w:"slides", pos:"n", ipa:"slaɪdz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'early' (sớm).", words: [ {w:"early", pos:"adv", ipa:"ˈɝli"} ] }
  ]},
  167: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'customer' (khách hàng).", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'accepted', thì quá khứ đơn (hành động đã xong).", words: [ {w:"accepted", pos:"v", ipa:"ækˈsɛptɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'our' + tính từ 'revised' (đã điều chỉnh, phân từ quá khứ) + danh từ chính 'schedule'.", words: [ {w:"our", pos:"det", ipa:"aʊr"}, {w:"revised", pos:"adj", ipa:"rɪˈvaɪzd"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'immediately' (ngay lập tức).", words: [ {w:"immediately", pos:"adv", ipa:"ɪˈmidiətli"} ] }
  ]},
  168: { parts: [
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu 'Could' đứng đầu câu hỏi (đảo ngữ), nêu lời đề nghị/xin phép.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you', đứng sau động từ khuyết thiếu trong câu hỏi.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu không 'to' 'help' (giúp) sau động từ khuyết thiếu.", words: [ {w:"help", pos:"v", ipa:"hɛlp"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ tân ngữ 'me'.", words: [ {w:"me", pos:"pron", ipa:"mi"} ] },
    { role: "C", note: "Bổ ngữ cho tân ngữ (object complement) - động từ nguyên mẫu không 'to' 'prepare' + tân ngữ 'these documents' (help sb + V = giúp ai làm gì).", words: [ {w:"prepare", pos:"v", ipa:"prɪˈpɛr"}, {w:"these", pos:"det", ipa:"ðiz"}, {w:"documents", pos:"n", ipa:"ˈdɑkjəmənts"} ] }
  ]},
  169: { parts: [
    { role: "X", note: "Khác - 'Please' (vui lòng), làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'submit' (nộp), câu mệnh lệnh.", words: [ {w:"submit", pos:"v", ipa:"səbˈmɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'your' + tính từ 'weekly' (hằng tuần) + danh từ chính 'report'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"weekly", pos:"adj", ipa:"ˈwikli"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh từ 'noon' (trước buổi trưa).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"noon", pos:"n", ipa:"nun"} ] }
  ]},
  170: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'found', quá khứ của find (tìm thấy).", words: [ {w:"found", pos:"v", ipa:"faʊnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'an' + tính từ so sánh hơn 'easier' + danh từ chính 'way' (cách dễ hơn).", words: [ {w:"an", pos:"det", ipa:"ən"}, {w:"easier", pos:"adj", ipa:"ˈiziər"}, {w:"way", pos:"n", ipa:"weɪ"} ] },
    { role: "X", note: "Khác - cụm động từ nguyên mẫu có 'to' (to-infinitive) bổ nghĩa cho 'way': to + 'organize' + tân ngữ 'files' (cách để sắp xếp hồ sơ).", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"organize", pos:"v", ipa:"ˈɔrɡəˌnaɪz"}, {w:"files", pos:"n", ipa:"faɪlz"} ] }
  ]},
  171: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She' trong dạng rút gọn 'She's' (= She is); 'is' là trợ động từ của thì tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - V-ing 'checking', cùng 'is' tạo thì hiện tại tiếp diễn (đang làm).", words: [ {w:"checking", pos:"v", ipa:"ˈtʃɛkɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'meeting room' (bổ nghĩa) + danh từ không đếm được 'equipment' (thiết bị).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"room", pos:"n", ipa:"rum"}, {w:"equipment", pos:"n", ipa:"ɪˈkwɪpmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now' (bây giờ).", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  172: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', thì quá khứ đơn (hành động đã xong).", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'question'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"question", pos:"n", ipa:"ˈkwɛstʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ cách thức, 'with' + danh từ 'confidence' (một cách tự tin).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"confidence", pos:"n", ipa:"ˈkɑnfədəns"} ] }
  ]},
  173: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We' trong dạng rút gọn 'We're' (= We are); 'are' là trợ động từ của thì tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - V-ing 'arranging', cùng 'are' tạo thì hiện tại tiếp diễn (đang làm).", words: [ {w:"arranging", pos:"v", ipa:"əˈreɪndʒɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'next week's' (của tuần sau) + danh từ 'customer' (bổ nghĩa) + danh từ số nhiều 'visits' (các buổi gặp).", words: [ {w:"next", pos:"adj", ipa:"nɛkst"}, {w:"week's", pos:"n", ipa:"wiks"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"visits", pos:"n", ipa:"ˈvɪzɪts"} ] }
  ]},
  174: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'manager' (quản lý).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'noticed', thì quá khứ đơn (hành động đã xong).", words: [ {w:"noticed", pos:"v", ipa:"ˈnoʊtɪst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'my' + tính từ 'recent' (gần đây) + danh từ chính 'improvement' (sự tiến bộ).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"recent", pos:"adj", ipa:"ˈrisənt"}, {w:"improvement", pos:"n", ipa:"ɪmˈpruvmənt"} ] }
  ]},
  175: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ 'office' (bổ nghĩa) + danh từ chính 'internet' (mạng văn phòng).", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"internet", pos:"n", ipa:"ˈɪntərˌnɛt"} ] },
    { role: "V", note: "Động từ (verb) - động từ nối 'became' (quá khứ của become = trở nên).", words: [ {w:"became", pos:"v", ipa:"bɪˈkeɪm"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ so sánh hơn 'faster' (nhanh hơn).", words: [ {w:"faster", pos:"adj", ipa:"ˈfæstər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'week' (tuần này).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"week", pos:"n", ipa:"wik"} ] }
  ]},
  176: { parts: [
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu 'Can' đứng đầu câu hỏi (đảo ngữ), nêu lời đề nghị/xin phép.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'we', đứng sau động từ khuyết thiếu trong câu hỏi.", words: [ {w:"we", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu không 'to' 'postpone' (hoãn) sau động từ khuyết thiếu.", words: [ {w:"postpone", pos:"v", ipa:"poʊstˈpoʊn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'training' (buổi đào tạo).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'until' (đến, cho tới) + 'tomorrow'.", words: [ {w:"until", pos:"prep", ipa:"ʌnˈtɪl"}, {w:"tomorrow", pos:"n", ipa:"təˈmɑroʊ"} ] }
  ]},
  177: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'organized', thì quá khứ đơn (hành động đã xong).", words: [ {w:"organized", pos:"v", ipa:"ˈɔrɡəˌnaɪzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'workspace' (khu vực làm việc).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"workspace", pos:"n", ipa:"ˈwɝkˌspeɪs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ so sánh hơn, 'more' + 'efficiently' (hiệu quả hơn).", words: [ {w:"more", pos:"adv", ipa:"mɔr"}, {w:"efficiently", pos:"adv", ipa:"ɪˈfɪʃəntli"} ] }
  ]},
  178: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'Our' + danh từ chính 'receptionist' (lễ tân).", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"receptionist", pos:"n", ipa:"rɪˈsɛpʃənɪst"} ] },
    { role: "V", note: "Động từ (verb) - 'confirmed', thì quá khứ đơn (hành động đã xong).", words: [ {w:"confirmed", pos:"v", ipa:"kənˈfɝmd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'appointment' (cuộc hẹn).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"appointment", pos:"n", ipa:"əˈpɔɪntmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'carefully' (cẩn thận).", words: [ {w:"carefully", pos:"adv", ipa:"ˈkɛrfəli"} ] }
  ]},
  179: { parts: [
    { role: "X", note: "Khác - 'Please' (vui lòng), làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'update' (cập nhật), câu mệnh lệnh.", words: [ {w:"update", pos:"v", ipa:"ʌpˈdeɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'visitor' (bổ nghĩa) + danh từ không đếm được 'information' (thông tin khách).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"visitor", pos:"n", ipa:"ˈvɪzətər"}, {w:"information", pos:"n", ipa:"ˌɪnfərˈmeɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'immediately' (ngay lập tức).", words: [ {w:"immediately", pos:"adv", ipa:"ɪˈmidiətli"} ] }
  ]},
  180: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', thì quá khứ đơn (hành động đã xong).", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' (của hôm nay) + danh từ chính 'checklist' (danh sách công việc).", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"checklist", pos:"n", ipa:"ˈtʃɛkˌlɪst"} ] }
  ]},
  181: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'welcomed', thì quá khứ đơn (hành động đã xong).", words: [ {w:"welcomed", pos:"v", ipa:"ˈwɛlkəmd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'employee' (nhân viên).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"nu"}, {w:"employee", pos:"n", ipa:"ɛmˈplɔɪi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'warmly' (nồng nhiệt).", words: [ {w:"warmly", pos:"adv", ipa:"ˈwɔrmli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  182: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'needs', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"needs", pos:"v", ipa:"nidz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'additional' (thêm) + danh từ 'training' (sự đào tạo).", words: [ {w:"additional", pos:"adj", ipa:"əˈdɪʃənəl"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + V-ing 'starting' + tân ngữ 'work' (trước khi bắt đầu làm việc).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"starting", pos:"v", ipa:"ˈstɑrtɪŋ"}, {w:"work", pos:"n", ipa:"wɝk"} ] }
  ]},
  183: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We' trong dạng rút gọn 'We're' (= We are); 'are' là trợ động từ của thì tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - V-ing 'preparing' + giới từ 'for' (prepare for = chuẩn bị cho), thì hiện tại tiếp diễn.", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"}, {w:"for", pos:"prep", ipa:"fɔr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' + danh từ 'client' (bổ nghĩa) + danh từ chính 'presentation' (buổi thuyết trình với khách hàng ngày mai).", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"client", pos:"n", ipa:"ˈklaɪənt"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"} ] }
  ]},
  184: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'supervisor' (trưởng nhóm).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"supervisor", pos:"n", ipa:"ˈsupərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'appreciated', thì quá khứ đơn (hành động đã xong).", words: [ {w:"appreciated", pos:"v", ipa:"əˈpriʃiˌeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'everyone's' (của mọi người) + danh từ chính 'cooperation' (sự hợp tác).", words: [ {w:"everyone's", pos:"pron", ipa:"ˈɛvriˌwʌnz"}, {w:"cooperation", pos:"n", ipa:"koʊˌɑpəˈreɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  185: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'customer' (khách hàng).", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - động từ nối 'seemed' (có vẻ), quá khứ đơn.", words: [ {w:"seemed", pos:"v", ipa:"simd"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, 'satisfied' (hài lòng) + 'with' + 'our explanation' (be satisfied with = hài lòng với).", words: [ {w:"satisfied", pos:"adj", ipa:"ˈsætɪsfaɪd"}, {w:"with", pos:"prep", ipa:"wɪð"}, {w:"our", pos:"det", ipa:"aʊr"}, {w:"explanation", pos:"n", ipa:"ˌɛkspləˈneɪʃən"} ] }
  ]},
  186: { parts: [
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu 'Could' đứng đầu câu hỏi (đảo ngữ), nêu lời đề nghị/xin phép.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you', đứng sau động từ khuyết thiếu trong câu hỏi.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu không 'to' 'reserve' (đặt trước) sau động từ khuyết thiếu.", words: [ {w:"reserve", pos:"v", ipa:"rɪˈzɝv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'room' (phòng họp).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"room", pos:"n", ipa:"rum"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ tần suất 'again' (lại, một lần nữa).", words: [ {w:"again", pos:"adv", ipa:"əˈɡɛn"} ] }
  ]},
  187: { parts: [
    { role: "X", note: "Khác - 'Please' (vui lòng), làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'send' (gửi), câu mệnh lệnh.", words: [ {w:"send", pos:"v", ipa:"sɛnd"} ] },
    { role: "O", note: "Tân ngữ gián tiếp (indirect object) - đại từ tân ngữ 'me' (người nhận).", words: [ {w:"me", pos:"pron", ipa:"mi"} ] },
    { role: "O", note: "Tân ngữ trực tiếp (direct object) - cụm danh từ, 'the' + tính từ 'updated' (đã cập nhật) + danh từ chính 'schedule'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"updated", pos:"adj", ipa:"ʌpˈdeɪtɪd"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'later' (sau, lát nữa).", words: [ {w:"later", pos:"adv", ipa:"ˈleɪtər"} ] }
  ]},
  188: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', thì quá khứ đơn (hành động đã xong).", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjud"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'all' + danh từ 'customer' (bổ nghĩa) + danh từ số nhiều 'requests' (yêu cầu).", words: [ {w:"all", pos:"det", ipa:"ɔl"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"requests", pos:"n", ipa:"rɪˈkwɛsts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'carefully' (cẩn thận).", words: [ {w:"carefully", pos:"adv", ipa:"ˈkɛrfəli"} ] }
  ]},
  189: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She' trong dạng rút gọn 'She's' (= She is); 'is' là trợ động từ của thì tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - V-ing 'organizing', cùng 'is' tạo thì hiện tại tiếp diễn (đang làm).", words: [ {w:"organizing", pos:"v", ipa:"ˈɔrɡəˌnaɪzɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' + danh từ 'interview' (bổ nghĩa) + danh từ chính 'schedule' (lịch phỏng vấn ngày mai).", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now' (bây giờ).", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  190: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', thì quá khứ đơn (hành động đã xong).", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + tính từ 'assigned' (được giao) + danh từ số ít 'activity' (hoạt động).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"assigned", pos:"adj", ipa:"əˈsaɪnd"}, {w:"activity", pos:"n", ipa:"ækˈtɪvəti"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'successfully' (thành công).", words: [ {w:"successfully", pos:"adv", ipa:"səkˈsɛsfəli"} ] }
  ]},
  191: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - trợ động từ 'are' + V-ing 'welcoming', thì hiện tại tiếp diễn (đang chào đón).", words: [ {w:"are", pos:"aux", ipa:"ər"}, {w:"welcoming", pos:"v", ipa:"ˈwɛlkəmɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'several' + tính từ 'new' + danh từ số nhiều 'employees'.", words: [ {w:"several", pos:"det", ipa:"ˈsɛvərəl"}, {w:"new", pos:"adj", ipa:"nu"}, {w:"employees", pos:"n", ipa:"ɛmˈplɔɪiz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  192: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'coworker' (đồng nghiệp).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'recommended', thì quá khứ đơn (hành động đã xong).", words: [ {w:"recommended", pos:"v", ipa:"ˌrɛkəˈmɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'useful' + tính từ 'online' + danh từ chính 'course' (khóa học).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"useful", pos:"adj", ipa:"ˈjusfəl"}, {w:"online", pos:"adj", ipa:"ˌɑnˈlaɪn"}, {w:"course", pos:"n", ipa:"kɔrs"} ] }
  ]},
  193: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'office' (văn phòng).", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - động từ nối 'looked' (trông có vẻ), quá khứ đơn.", words: [ {w:"looked", pos:"v", ipa:"lʊkt"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, 'much' nhấn mạnh tính từ so sánh hơn 'brighter' (sáng sủa hơn nhiều).", words: [ {w:"much", pos:"adv", ipa:"mʌtʃ"}, {w:"brighter", pos:"adj", ipa:"ˈbraɪtər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + V-ing 'cleaning' (danh động từ sau giới từ: sau khi dọn dẹp).", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"cleaning", pos:"v", ipa:"ˈklinɪŋ"} ] }
  ]},
  194: { parts: [
    { role: "X", note: "Khác - 'Please' (vui lòng), làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'remember' + 'to' + động từ nguyên mẫu 'lock' (remember to + V = nhớ phải làm gì), câu mệnh lệnh.", words: [ {w:"remember", pos:"v", ipa:"rɪˈmɛmbər"}, {w:"to", pos:"part", ipa:"tə"}, {w:"lock", pos:"v", ipa:"lɑk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'room'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"room", pos:"n", ipa:"rum"} ] }
  ]},
  195: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', thì quá khứ đơn (hành động đã xong).", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'project' (bổ nghĩa) + danh từ chính 'budget' (ngân sách).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"}, {w:"budget", pos:"n", ipa:"ˈbʌdʒɪt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + tính từ sở hữu 'our' + danh từ 'discussion'.", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"our", pos:"det", ipa:"aʊr"}, {w:"discussion", pos:"n", ipa:"dɪˈskʌʃən"} ] }
  ]},
  196: { parts: [
    { role: "X", note: "Khác - 'Please' (vui lòng), làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'compare' (so sánh), câu mệnh lệnh.", words: [ {w:"compare", pos:"v", ipa:"kəmˈpɛr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định 'these' + danh từ số nhiều 'reports'.", words: [ {w:"these", pos:"det", ipa:"ðiz"}, {w:"reports", pos:"n", ipa:"rɪˈpɔrts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + 'the' + danh từ 'meeting'.", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] }
  ]},
  197: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We' trong dạng rút gọn 'We're' (= We are); 'are' là trợ động từ của thì tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - V-ing 'expecting', cùng 'are' tạo thì hiện tại tiếp diễn (đang làm).", words: [ {w:"expecting", pos:"v", ipa:"ɪkˈspɛktɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'several' + danh từ số nhiều 'visitors' (khách đến thăm).", words: [ {w:"several", pos:"det", ipa:"ˈsɛvərəl"}, {w:"visitors", pos:"n", ipa:"ˈvɪzətərz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'afternoon' (chiều nay).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"afternoon", pos:"n", ipa:"ˌæftərˈnun"} ] }
  ]},
  198: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'explained', thì quá khứ đơn (hành động đã xong).", words: [ {w:"explained", pos:"v", ipa:"ɪkˈspleɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'process'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"nu"}, {w:"process", pos:"n", ipa:"ˈprɑsɛs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ chỉ cách thức, 'very' (rất) bổ nghĩa cho 'clearly' (rõ ràng).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"clearly", pos:"adv", ipa:"ˈklɪrli"} ] }
  ]},
  199: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'submitted', thì quá khứ đơn (hành động đã xong).", words: [ {w:"submitted", pos:"v", ipa:"səbˈmɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'completed' (đã hoàn chỉnh, phân từ quá khứ) + danh từ chính 'application'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"completed", pos:"adj", ipa:"kəmˈplitɪd"}, {w:"application", pos:"n", ipa:"ˌæpləˈkeɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'morning' (sáng nay).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"morning", pos:"n", ipa:"ˈmɔrnɪŋ"} ] }
  ]},
  200: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'manager' (quản lý).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'requested', thì quá khứ đơn (hành động đã xong).", words: [ {w:"requested", pos:"v", ipa:"rɪˈkwɛstɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'additional' (thêm) + danh từ 'customer' (bổ nghĩa) + danh từ không đếm được 'feedback'.", words: [ {w:"additional", pos:"adj", ipa:"əˈdɪʃənəl"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"feedback", pos:"n", ipa:"ˈfidˌbæk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  201: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'called', quá khứ đơn của 'call' (gọi điện).", words: [ {w:"called", pos:"v", ipa:"kɔld"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'again' (lại, lần nữa).", words: [ {w:"again", pos:"adv", ipa:"əˈɡɛn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'with' + 'another question' (với một câu hỏi khác).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"question", pos:"n", ipa:"ˈkwɛstʃən"} ] }
  ]},
  202: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ khuyết thiếu 'Can' đảo lên đầu để tạo câu hỏi lời nhờ.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you', người được nhờ.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'check' (kiểm tra).", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - mệnh đề danh từ 'whether + S + V' (liệu mọi thứ đã sẵn sàng chưa); 'everything' chủ ngữ, 'is' to be, 'ready' tính từ bổ ngữ.", words: [ {w:"whether", pos:"conj", ipa:"ˈwɛðər"}, {w:"everything", pos:"pron", ipa:"ˈɛvriˌθɪŋ"}, {w:"is", pos:"v", ipa:"ɪz"}, {w:"ready", pos:"adj", ipa:"ˈrɛdi"} ] }
  ]},
  203: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'Our' + danh từ chính 'team'.", words: [ {w:"Our", pos:"det", ipa:"ˈaʊər"}, {w:"team", pos:"n", ipa:"tiːm"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại hoàn thành 'has + V3' (has improved = đã cải thiện).", words: [ {w:"has", pos:"aux", ipa:"hæz"}, {w:"improved", pos:"v", ipa:"ɪmˈpruvd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'communication' (sự giao tiếp).", words: [ {w:"communication", pos:"n", ipa:"kəˌmjunəˈkeɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ mức độ 'significantly' (đáng kể).", words: [ {w:"significantly", pos:"adv", ipa:"sɪɡˈnɪfɪkəntli"} ] }
  ]},
  204: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'upload' trong câu mệnh lệnh (tải lên).", words: [ {w:"upload", pos:"v", ipa:"ʌpˈloʊd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'final' + danh từ chính 'document'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"final", pos:"adj", ipa:"ˈfaɪnəl"}, {w:"document", pos:"n", ipa:"ˈdɑkjəmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh từ 'noon' (trước buổi trưa).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"noon", pos:"n", ipa:"nuːn"} ] }
  ]},
  205: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ đơn của 'answer' (trả lời).", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ hạn định 'several' (vài) + danh từ số nhiều 'emails'.", words: [ {w:"several", pos:"det", ipa:"ˈsɛvərəl"}, {w:"emails", pos:"n", ipa:"ˈiːˌmeɪlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' + 'my break' (trong giờ nghỉ).", words: [ {w:"during", pos:"prep", ipa:"ˈdʊrɪŋ"}, {w:"my", pos:"det", ipa:"maɪ"}, {w:"break", pos:"n", ipa:"breɪk"} ] }
  ]},
  206: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is', chứa chủ ngữ 'She' và to be 'is' của thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - 'organizing', V-ing của thì hiện tại tiếp diễn (is organizing = đang sắp xếp).", words: [ {w:"organizing", pos:"v", ipa:"ˈɔrɡəˌnaɪzɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ 'workshop' (bổ nghĩa) + danh từ chính 'materials'.", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"workshop", pos:"n", ipa:"ˈwɝkˌʃɑp"}, {w:"materials", pos:"n", ipa:"məˈtɪriəlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'carefully' (cẩn thận).", words: [ {w:"carefully", pos:"adv", ipa:"ˈkɛrfəli"} ] }
  ]},
  207: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'fixed', quá khứ đơn của 'fix' (sửa).", words: [ {w:"fixed", pos:"v", ipa:"fɪkst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'network' (bổ nghĩa) + danh từ chính 'problem'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"network", pos:"n", ipa:"ˈnɛtˌwɝk"}, {w:"problem", pos:"n", ipa:"ˈprɑbləm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'without' + danh từ 'assistance' (không cần trợ giúp).", words: [ {w:"without", pos:"prep", ipa:"wɪˈðaʊt"}, {w:"assistance", pos:"n", ipa:"əˈsɪstəns"} ] }
  ]},
  208: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'need to' + động từ nguyên mẫu 'confirm' (cần xác nhận).", words: [ {w:"need", pos:"v", ipa:"niːd"}, {w:"to", pos:"part", ipa:"tə"}, {w:"confirm", pos:"v", ipa:"kənˈfɝm"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' + danh từ chính 'appointment' (cuộc hẹn ngày mai).", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"appointment", pos:"n", ipa:"əˈpɔɪntmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'soon' (sớm).", words: [ {w:"soon", pos:"adv", ipa:"suːn"} ] }
  ]},
  209: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'meeting'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] },
    { role: "V", note: "Động từ (verb) - 'ended', quá khứ đơn của 'end' (kết thúc).", words: [ {w:"ended", pos:"v", ipa:"ˈɛndɪd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - so sánh hơn 'earlier than expected' (sớm hơn dự kiến); 'than' liên từ, 'expected' quá khứ phân từ.", words: [ {w:"earlier", pos:"adv", ipa:"ˈɝliər"}, {w:"than", pos:"conj", ipa:"ðæn"}, {w:"expected", pos:"v", ipa:"ɪkˈspɛktɪd"} ] }
  ]},
  210: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Could' đảo lên đầu, lời nhờ lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you', người được nhờ.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'share' (chia sẻ).", words: [ {w:"share", pos:"v", ipa:"ʃɛr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'your' + danh từ chính 'presentation'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'with' + đại từ 'everyone' (share sth with sb = chia sẻ với ai).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] }
  ]},
  211: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'coworker' (đồng nghiệp).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'volunteered to' + động từ nguyên mẫu 'help' (tình nguyện giúp), quá khứ đơn.", words: [ {w:"volunteered", pos:"v", ipa:"ˌvɑlənˈtɪrd"}, {w:"to", pos:"part", ipa:"tə"}, {w:"help", pos:"v", ipa:"hɛlp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'employee' (nhân viên mới).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"nuː"}, {w:"employee", pos:"n", ipa:"ɛmˈplɔɪi"} ] }
  ]},
  212: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'interviewer' (người phỏng vấn).", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"interviewer", pos:"n", ipa:"ˈɪntərˌvjuər"} ] },
    { role: "V", note: "Động từ (verb) - 'explained', quá khứ đơn của 'explain' (giải thích).", words: [ {w:"explained", pos:"v", ipa:"ɪkˈspleɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'hiring' (bổ nghĩa) + danh từ chính 'process' (quy trình tuyển dụng).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"hiring", pos:"n", ipa:"ˈhaɪərɪŋ"}, {w:"process", pos:"n", ipa:"ˈprɑsɛs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'carefully' (cẩn thận).", words: [ {w:"carefully", pos:"adv", ipa:"ˈkɛrfəli"} ] }
  ]},
  213: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'bring' trong câu mệnh lệnh (mang theo).", words: [ {w:"bring", pos:"v", ipa:"brɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'all' + tính từ 'required' (bắt buộc) + danh từ chính 'documents'.", words: [ {w:"all", pos:"det", ipa:"ɔl"}, {w:"required", pos:"adj", ipa:"rɪˈkwaɪərd"}, {w:"documents", pos:"n", ipa:"ˈdɑkjəmənts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'tomorrow'.", words: [ {w:"tomorrow", pos:"adv", ipa:"təˈmɑroʊ"} ] }
  ]},
  214: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'need to' + động từ nguyên mẫu 'discuss' (cần thảo luận).", words: [ {w:"need", pos:"v", ipa:"niːd"}, {w:"to", pos:"part", ipa:"tə"}, {w:"discuss", pos:"v", ipa:"dɪˈskʌs"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định 'this' + danh từ chính 'issue' (vấn đề này).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"issue", pos:"n", ipa:"ˈɪʃu"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'privately' (riêng tư).", words: [ {w:"privately", pos:"adv", ipa:"ˈpraɪvətli"} ] }
  ]},
  215: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'finished', quá khứ đơn, theo sau là V-ing (finish + V-ing = làm xong việc gì).", words: [ {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm V-ing 'preparing the meeting agenda' (việc chuẩn bị chương trình họp).", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"agenda", pos:"n", ipa:"əˈdʒɛndə"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'early' (sớm).", words: [ {w:"early", pos:"adv", ipa:"ˈɝli"} ] }
  ]},
  216: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'followed', quá khứ đơn của 'follow' (làm theo).", words: [ {w:"followed", pos:"v", ipa:"ˈfɑloʊd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'instruction' (mọi hướng dẫn).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"instruction", pos:"n", ipa:"ɪnˈstrʌkʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'without' + 'any problems' (không gặp vấn đề gì).", words: [ {w:"without", pos:"prep", ipa:"wɪˈðaʊt"}, {w:"any", pos:"det", ipa:"ˈɛni"}, {w:"problems", pos:"n", ipa:"ˈprɑbləmz"} ] }
  ]},
  217: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are', chứa chủ ngữ 'We' và to be 'are' của thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'updating', V-ing của thì hiện tại tiếp diễn (are updating = đang cập nhật).", words: [ {w:"updating", pos:"v", ipa:"ʌpˈdeɪtɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'customer' (bổ nghĩa) + danh từ chính 'database'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"database", pos:"n", ipa:"ˈdeɪtəˌbeɪs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian 'this week' (tuần này).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"week", pos:"n", ipa:"wiːk"} ] }
  ]},
  218: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'supervisor' (người giám sát).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"supervisor", pos:"n", ipa:"ˈsuːpərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'offered', quá khứ đơn của 'offer' (đưa ra).", words: [ {w:"offered", pos:"v", ipa:"ˈɔfərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'valuable' + danh từ không đếm được 'advice' (lời khuyên quý giá).", words: [ {w:"valuable", pos:"adj", ipa:"ˈvæljuəbəl"}, {w:"advice", pos:"n", ipa:"ədˈvaɪs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday'.", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  219: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - 'seemed', động từ nối (linking verb) quá khứ của 'seem' (có vẻ).", words: [ {w:"seemed", pos:"v", ipa:"simd"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, trạng từ 'unusually' (bất thường) bổ nghĩa cho tính từ 'busy'.", words: [ {w:"unusually", pos:"adv", ipa:"ʌnˈjuʒuəli"}, {w:"busy", pos:"adj", ipa:"ˈbɪzi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian 'this afternoon' (chiều nay).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"afternoon", pos:"n", ipa:"ˌæftərˈnuːn"} ] }
  ]},
  220: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Can' đảo lên đầu tạo câu hỏi xin phép/đề nghị.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'we'.", words: [ {w:"we", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'reschedule' (dời lịch).", words: [ {w:"reschedule", pos:"v", ipa:"ˌriˈskɛdʒuːl"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'interview'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'until' + 'Friday' (đến thứ Sáu).", words: [ {w:"until", pos:"prep", ipa:"ʌnˈtɪl"}, {w:"Friday", pos:"n", ipa:"ˈfraɪdeɪ"} ] }
  ]},
  221: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete' (hoàn thành).", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'assignment' (mọi nhiệm vụ).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"assignment", pos:"n", ipa:"əˈsaɪnmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + 'the deadline' (trước hạn chót).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"deadline", pos:"n", ipa:"ˈdɛdˌlaɪn"} ] }
  ]},
  222: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'receptionist' (lễ tân).", words: [ {w:"Our", pos:"det", ipa:"ˈaʊər"}, {w:"receptionist", pos:"n", ipa:"rɪˈsɛpʃənɪst"} ] },
    { role: "V", note: "Động từ (verb) - 'directed', quá khứ đơn của 'direct' (hướng dẫn, chỉ đường).", words: [ {w:"directed", pos:"v", ipa:"dəˈrɛktɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'visitors' (khách đến thăm).", words: [ {w:"visitors", pos:"n", ipa:"ˈvɪzətərz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ hướng, 'to' + 'the conference room' (đến phòng hội nghị).", words: [ {w:"to", pos:"prep", ipa:"tə"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"conference", pos:"n", ipa:"ˈkɑnfərəns"}, {w:"room", pos:"n", ipa:"ruːm"} ] }
  ]},
  223: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'check' trong câu mệnh lệnh.", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'spelling' (chính tả).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"spelling", pos:"n", ipa:"ˈspɛlɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'before' + V-ing 'sending it' (trước khi gửi nó).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"sending", pos:"v", ipa:"ˈsɛndɪŋ"}, {w:"it", pos:"pron", ipa:"ɪt"} ] }
  ]},
  224: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot to' + động từ nguyên mẫu 'update' (quên cập nhật), quá khứ đơn của 'forget'.", words: [ {w:"forgot", pos:"v", ipa:"fərˈɡɑt"}, {w:"to", pos:"part", ipa:"tə"}, {w:"update", pos:"v", ipa:"ʌpˈdeɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'attendance' (bổ nghĩa) + danh từ chính 'record' (sổ chấm công).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"attendance", pos:"n", ipa:"əˈtɛndəns"}, {w:"record", pos:"n", ipa:"ˈrɛkərd"} ] }
  ]},
  225: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is', chứa chủ ngữ 'She' và to be 'is' của thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewing', V-ing của thì hiện tại tiếp diễn (is reviewing = đang xem xét).", words: [ {w:"reviewing", pos:"v", ipa:"rɪˈvjuɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'contract' (hợp đồng).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"contract", pos:"n", ipa:"ˈkɑntrækt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'with' + 'our manager' (cùng với quản lý).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] }
  ]},
  226: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'attended', quá khứ đơn của 'attend' (tham dự).", words: [ {w:"attended", pos:"v", ipa:"əˈtɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + 'customer service' (bổ nghĩa) + danh từ chính 'workshop' (buổi hội thảo về dịch vụ khách hàng).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"service", pos:"n", ipa:"ˈsɝvɪs"}, {w:"workshop", pos:"n", ipa:"ˈwɝkˌʃɑp"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday'.", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  227: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại hoàn thành 'have + V3' (have planned = đã lên kế hoạch).", words: [ {w:"have", pos:"aux", ipa:"hæv"}, {w:"planned", pos:"v", ipa:"plænd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ 'training' (bổ nghĩa) + danh từ chính 'session' (một buổi đào tạo khác).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"session", pos:"n", ipa:"ˈsɛʃən"} ] }
  ]},
  228: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'desk'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"desk", pos:"n", ipa:"dɛsk"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is', nối chủ ngữ với bổ ngữ.", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ so sánh hơn 'more organized' (ngăn nắp hơn), 'much' nhấn mạnh mức độ.", words: [ {w:"much", pos:"adv", ipa:"mʌtʃ"}, {w:"more", pos:"adv", ipa:"mɔr"}, {w:"organized", pos:"adj", ipa:"ˈɔrɡəˌnaɪzd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now'.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  229: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'requested', quá khứ đơn của 'request' (yêu cầu).", words: [ {w:"requested", pos:"v", ipa:"rɪˈkwɛstɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'an' + tính từ so sánh hơn 'earlier' + 'delivery' (bổ nghĩa) + danh từ chính 'date' (ngày giao hàng sớm hơn).", words: [ {w:"an", pos:"det", ipa:"ən"}, {w:"earlier", pos:"adj", ipa:"ˈɝliər"}, {w:"delivery", pos:"n", ipa:"dɪˈlɪvəri"}, {w:"date", pos:"n", ipa:"deɪt"} ] }
  ]},
  230: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Can' đảo lên đầu tạo câu hỏi xin phép.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'join' (tham gia).", words: [ {w:"join", pos:"v", ipa:"dʒɔɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' + 'planning' (bổ nghĩa) + danh từ chính 'meeting' (cuộc họp lập kế hoạch ngày mai).", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"planning", pos:"n", ipa:"ˈplænɪŋ"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  231: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'discussion' (cuộc thảo luận).", words: [ {w:"Our", pos:"det", ipa:"ˈaʊər"}, {w:"discussion", pos:"n", ipa:"dɪˈskʌʃən"} ] },
    { role: "V", note: "Động từ (verb) - 'helped' + động từ nguyên mẫu không 'to' 'solve' (help + V = giúp giải quyết), quá khứ đơn.", words: [ {w:"helped", pos:"v", ipa:"hɛlpt"}, {w:"solve", pos:"v", ipa:"sɑlv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'several' + danh từ số nhiều 'misunderstandings' (vài hiểu lầm).", words: [ {w:"several", pos:"det", ipa:"ˈsɛvərəl"}, {w:"misunderstandings", pos:"n", ipa:"ˌmɪsˌʌndərˈstændɪŋz"} ] }
  ]},
  232: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'save' trong câu mệnh lệnh (lưu).", words: [ {w:"save", pos:"v", ipa:"seɪv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'document' (mọi tài liệu).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"document", pos:"n", ipa:"ˈdɑkjəmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'in' + 'this folder' (trong thư mục này).", words: [ {w:"in", pos:"prep", ipa:"ɪn"}, {w:"this", pos:"det", ipa:"ðɪs"}, {w:"folder", pos:"n", ipa:"ˈfoʊldər"} ] }
  ]},
  233: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'checked', quá khứ đơn của 'check' (kiểm tra).", words: [ {w:"checked", pos:"v", ipa:"tʃɛkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'customer' (bổ nghĩa) + danh từ không đếm được 'information' (thông tin khách hàng).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"information", pos:"n", ipa:"ˌɪnfərˈmeɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ tần suất 'twice' (hai lần) và chỉ thời gian 'today'.", words: [ {w:"twice", pos:"adv", ipa:"twaɪs"}, {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  234: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is', chứa chủ ngữ 'She' và to be 'is' của thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - 'preparing', V-ing của thì hiện tại tiếp diễn (is preparing = đang chuẩn bị).", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'questions' (các câu hỏi).", words: [ {w:"questions", pos:"n", ipa:"ˈkwɛstʃənz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + 'tomorrow's interview' (cho buổi phỏng vấn ngày mai).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"} ] }
  ]},
  235: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'explained', quá khứ đơn của 'explain' (giải thích).", words: [ {w:"explained", pos:"v", ipa:"ɪkˈspleɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'report' (báo cáo).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' + 'our meeting' (trong cuộc họp).", words: [ {w:"during", pos:"prep", ipa:"ˈdʊrɪŋ"}, {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  236: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are', chứa chủ ngữ 'We' và to be 'are' của thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'collecting', V-ing của thì hiện tại tiếp diễn (are collecting = đang thu thập).", words: [ {w:"collecting", pos:"v", ipa:"kəˈlɛktɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'feedback' (ý kiến phản hồi).", words: [ {w:"feedback", pos:"n", ipa:"ˈfiːdˌbæk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nguồn, 'from' + 'every department' (từ mọi phòng ban).", words: [ {w:"from", pos:"prep", ipa:"frəm"}, {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"department", pos:"n", ipa:"ˈdipɑrtmənt"} ] }
  ]},
  237: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'congratulated', quá khứ đơn của 'congratulate' (chúc mừng).", words: [ {w:"congratulated", pos:"v", ipa:"kənˈɡrætʃəˌleɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ tân ngữ 'me'.", words: [ {w:"me", pos:"pron", ipa:"mi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'on' + 'my promotion' (congratulate sb on sth = chúc mừng ai về việc gì; promotion = thăng chức).", words: [ {w:"on", pos:"prep", ipa:"ɑn"}, {w:"my", pos:"det", ipa:"maɪ"}, {w:"promotion", pos:"n", ipa:"prəˈmoʊʃən"} ] }
  ]},
  238: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'printer' (máy in).", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"} ] },
    { role: "V", note: "Động từ (verb) - 'stopped', quá khứ đơn của 'stop', theo sau là V-ing (stop + V-ing = ngừng làm gì).", words: [ {w:"stopped", pos:"v", ipa:"stɑpt"} ] },
    { role: "O", note: "Tân ngữ (object) - V-ing 'working' (stop working = ngừng hoạt động).", words: [ {w:"working", pos:"v", ipa:"ˈwɝkɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' + 'the presentation' (trong lúc thuyết trình).", words: [ {w:"during", pos:"prep", ipa:"ˈdʊrɪŋ"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"} ] }
  ]},
  239: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Could' đảo lên đầu, lời nhờ lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you', người được nhờ.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'remind' (nhắc nhở).", words: [ {w:"remind", pos:"v", ipa:"rɪˈmaɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ 'everyone' (mọi người).", words: [ {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'about' + 'tomorrow's deadline' (remind sb about sth = nhắc ai về việc gì).", words: [ {w:"about", pos:"prep", ipa:"əˈbaʊt"}, {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"deadline", pos:"n", ipa:"ˈdɛdˌlaɪn"} ] }
  ]},
  240: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'keep' trong câu mệnh lệnh (giữ).", words: [ {w:"keep", pos:"v", ipa:"kiːp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'all' + 'customer' (bổ nghĩa) + danh từ chính 'information'.", words: [ {w:"all", pos:"det", ipa:"ɔl"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"information", pos:"n", ipa:"ˌɪnfərˈmeɪʃən"} ] },
    { role: "C", note: "Bổ ngữ tân ngữ (object complement) - tính từ 'confidential' (bảo mật); keep sth + adj = giữ cho cái gì ở trạng thái nào.", words: [ {w:"confidential", pos:"adj", ipa:"ˌkɑnfəˈdɛnʃəl"} ] }
  ]},
  241: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete' (hoàn thành).", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'training' (khóa đào tạo).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - so sánh hơn 'earlier than expected' (sớm hơn dự kiến); 'than' liên từ, 'expected' quá khứ phân từ.", words: [ {w:"earlier", pos:"adv", ipa:"ˈɝliər"}, {w:"than", pos:"conj", ipa:"ðæn"}, {w:"expected", pos:"v", ipa:"ɪkˈspɛktɪd"} ] }
  ]},
  242: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'suggested', quá khứ đơn của 'suggest' (đề xuất).", words: [ {w:"suggested", pos:"v", ipa:"səˈdʒɛstɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ so sánh hơn 'better' + danh từ chính 'way' (một cách tốt hơn).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"better", pos:"adj", ipa:"ˈbɛtər"}, {w:"way", pos:"n", ipa:"weɪ"} ] },
    { role: "X", note: "Khác - cụm to-infinitive bổ nghĩa cho 'way': way to + V = cách để làm gì; 'files' là tân ngữ của 'organize'.", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"organize", pos:"v", ipa:"ˈɔrɡəˌnaɪz"}, {w:"files", pos:"n", ipa:"faɪlz"} ] }
  ]},
  243: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'prepared', quá khứ đơn của 'prepare' (chuẩn bị).", words: [ {w:"prepared", pos:"v", ipa:"prɪˈpɛrd"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everything' (mọi thứ).", words: [ {w:"everything", pos:"pron", ipa:"ˈɛvriˌθɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - mệnh đề trạng ngữ chỉ thời gian, liên từ 'before' + chủ ngữ 'the visitors' + động từ quá khứ 'arrived' (trước khi khách đến).", words: [ {w:"before", pos:"conj", ipa:"bɪˈfɔr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"visitors", pos:"n", ipa:"ˈvɪzətərz"}, {w:"arrived", pos:"v", ipa:"əˈraɪvd"} ] }
  ]},
  244: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are', chứa chủ ngữ 'We' và to be 'are' của thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewing', V-ing của thì hiện tại tiếp diễn (are reviewing = đang xem xét lại).", words: [ {w:"reviewing", pos:"v", ipa:"rɪˈvjuɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'this month's' + danh từ chính 'performance' (hiệu suất tháng này).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"month's", pos:"n", ipa:"mʌnθs"}, {w:"performance", pos:"n", ipa:"pərˈfɔrməns"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'together' (cùng nhau).", words: [ {w:"together", pos:"adv", ipa:"təˈɡɛðər"} ] }
  ]},
  245: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker' (đồng nghiệp).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'noticed', quá khứ đơn của 'notice' (nhận thấy, phát hiện).", words: [ {w:"noticed", pos:"v", ipa:"ˈnoʊtɪst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'an' + danh từ chính 'error' (một lỗi).", words: [ {w:"an", pos:"det", ipa:"ən"}, {w:"error", pos:"n", ipa:"ˈɛrər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'in' + 'the report' (trong báo cáo).", words: [ {w:"in", pos:"prep", ipa:"ɪn"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] }
  ]},
  246: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'appreciated', quá khứ đơn của 'appreciate' (đánh giá cao, cảm kích).", words: [ {w:"appreciated", pos:"v", ipa:"əˈpriʃiˌeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + tính từ 'detailed' (chi tiết) + danh từ chính 'explanation' (lời giải thích).", words: [ {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"detailed", pos:"adj", ipa:"dɪˈteɪld"}, {w:"explanation", pos:"n", ipa:"ˌɛkspləˈneɪʃən"} ] }
  ]},
  247: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Can' đảo lên đầu tạo câu hỏi lời nhờ.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you', người được nhờ.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'forward' (chuyển tiếp).", words: [ {w:"forward", pos:"v", ipa:"ˈfɔrwərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định 'these' + danh từ số nhiều 'documents'.", words: [ {w:"these", pos:"det", ipa:"ðiz"}, {w:"documents", pos:"n", ipa:"ˈdɑkjəmənts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ hướng, 'to' + đại từ 'everyone' (cho mọi người).", words: [ {w:"to", pos:"prep", ipa:"tə"}, {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] }
  ]},
  248: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'complete' trong câu mệnh lệnh (hoàn thành, điền).", words: [ {w:"complete", pos:"v", ipa:"kəmˈpliːt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'online' (trực tuyến) + danh từ chính 'form' (biểu mẫu).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"online", pos:"adj", ipa:"ˌɑnˈlaɪn"}, {w:"form", pos:"n", ipa:"fɔrm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + 'Friday' (trước thứ Sáu).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"Friday", pos:"n", ipa:"ˈfraɪdeɪ"} ] }
  ]},
  249: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'received', quá khứ đơn của 'receive' (nhận được).", words: [ {w:"received", pos:"v", ipa:"rɪˈsiːvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'useful' + danh từ số nhiều 'suggestions' (những gợi ý hữu ích).", words: [ {w:"useful", pos:"adj", ipa:"ˈjuːsfəl"}, {w:"suggestions", pos:"n", ipa:"səɡˈdʒɛstʃənz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + 'the meeting' (sau cuộc họp).", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  250: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is', chứa chủ ngữ 'She' và to be 'is' của thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - 'updating', V-ing của thì hiện tại tiếp diễn (is updating = đang cập nhật).", words: [ {w:"updating", pos:"v", ipa:"ʌpˈdeɪtɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'training' (bổ nghĩa) + danh từ chính 'schedule' (lịch đào tạo).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian 'this afternoon' (chiều nay); hiện tại tiếp diễn có thể chỉ kế hoạch gần.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"afternoon", pos:"n", ipa:"ˌæftərˈnuːn"} ] }
  ]},
  251: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'invited', quá khứ đơn của 'invite' (mời).", words: [ {w:"invited", pos:"v", ipa:"ɪnˈvaɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'customer'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ hướng, 'to' + 'our office' (invite sb to + nơi = mời ai đến đâu).", words: [ {w:"to", pos:"prep", ipa:"tə"}, {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] }
  ]},
  252: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', quá khứ đơn của 'solve' (giải quyết).", words: [ {w:"solved", pos:"v", ipa:"sɑlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ chính 'problem' (thêm một vấn đề).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"problem", pos:"n", ipa:"ˈprɑbləm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh từ 'lunchtime' (trước giờ ăn trưa).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"lunchtime", pos:"n", ipa:"ˈlʌntʃˌtaɪm"} ] }
  ]},
  253: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'supervisor' (người giám sát).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"supervisor", pos:"n", ipa:"ˈsuːpərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'praised', quá khứ đơn của 'praise' (khen ngợi).", words: [ {w:"praised", pos:"v", ipa:"preɪzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + tính từ 'excellent' + danh từ chính 'teamwork' (tinh thần làm việc nhóm xuất sắc).", words: [ {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"excellent", pos:"adj", ipa:"ˈɛksələnt"}, {w:"teamwork", pos:"n", ipa:"ˈtiːmˌwɝk"} ] }
  ]},
  254: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - 'became', động từ nối quá khứ của 'become' (trở nên).", words: [ {w:"became", pos:"v", ipa:"bɪˈkeɪm"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ so sánh hơn 'quieter' (yên tĩnh hơn).", words: [ {w:"quieter", pos:"adj", ipa:"ˈkwaɪətər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - mệnh đề trạng ngữ chỉ thời gian, liên từ 'after' + chủ ngữ 'everyone' + động từ quá khứ 'left' (sau khi mọi người về).", words: [ {w:"after", pos:"conj", ipa:"ˈæftər"}, {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"}, {w:"left", pos:"v", ipa:"lɛft"} ] }
  ]},
  255: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Could' đảo lên đầu, lời nhờ lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you', người được nhờ.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'explain' (giải thích).", words: [ {w:"explain", pos:"v", ipa:"ɪkˈspleɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'schedule' (lịch trình).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ 'one more time' (thêm một lần nữa); 'one' số từ + 'more' (thêm) + danh từ 'time' (lần).", words: [ {w:"one", pos:"det", ipa:"wʌn"}, {w:"more", pos:"det", ipa:"mɔr"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  256: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'prepare' trong câu mệnh lệnh (chuẩn bị).", words: [ {w:"prepare", pos:"v", ipa:"prɪˈpɛr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'enough' (đủ) + danh từ số nhiều 'copies' (bản sao).", words: [ {w:"enough", pos:"det", ipa:"ɪˈnʌf"}, {w:"copies", pos:"n", ipa:"ˈkɑpiz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + 'the meeting' (cho cuộc họp).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  257: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', quá khứ đơn của 'update' (cập nhật).", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + 'contact' (bổ nghĩa) + danh từ chính 'details' (thông tin liên lạc).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"contact", pos:"n", ipa:"ˈkɑnˌtækt"}, {w:"details", pos:"n", ipa:"ˈdiːteɪlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday'.", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  258: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ đơn của 'answer' (trả lời).", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'customer' (mọi khách hàng).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - hai trạng từ chỉ cách thức nối bằng liên từ 'and': 'politely' (lịch sự) và 'patiently' (kiên nhẫn).", words: [ {w:"politely", pos:"adv", ipa:"pəˈlaɪtli"}, {w:"and", pos:"conj", ipa:"ænd"}, {w:"patiently", pos:"adv", ipa:"ˈpeɪʃəntli"} ] }
  ]},
  259: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'finished', quá khứ đơn, theo sau là V-ing (finish + V-ing = làm xong việc gì).", words: [ {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm V-ing 'reviewing the document' (việc xem lại tài liệu).", words: [ {w:"reviewing", pos:"v", ipa:"rɪˈvjuɪŋ"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"document", pos:"n", ipa:"ˈdɑkjəmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh từ 'lunch' (trước bữa trưa).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] }
  ]},
  260: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are', chứa chủ ngữ 'We' và to be 'are' của thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'planning', V-ing của thì hiện tại tiếp diễn (are planning = đang lên kế hoạch).", words: [ {w:"planning", pos:"v", ipa:"ˈplænɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'several' + 'customer' (bổ nghĩa) + danh từ số nhiều 'visits' (vài chuyến thăm khách hàng).", words: [ {w:"several", pos:"det", ipa:"ˈsɛvərəl"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"visits", pos:"n", ipa:"ˈvɪzɪts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian 'next month' (tháng sau).", words: [ {w:"next", pos:"det", ipa:"nɛkst"}, {w:"month", pos:"n", ipa:"mʌnθ"} ] }
  ]},
  261: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'encouraged', quá khứ đơn của 'encourage' (khuyến khích).", words: [ {w:"encouraged", pos:"v", ipa:"ɪnˈkɝɪdʒd"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ tân ngữ 'us'.", words: [ {w:"us", pos:"pron", ipa:"ʌs"} ] },
    { role: "C", note: "Bổ ngữ tân ngữ (object complement) - cụm to-infinitive 'to share ideas' (encourage sb to + V = khuyến khích ai làm gì).", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"share", pos:"v", ipa:"ʃɛr"}, {w:"ideas", pos:"n", ipa:"aɪˈdiəz"} ] }
  ]},
  262: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'meeting'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] },
    { role: "V", note: "Động từ (verb) - 'continued', quá khứ đơn của 'continue' (tiếp tục, kéo dài).", words: [ {w:"continued", pos:"v", ipa:"kənˈtɪnjuːd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ so sánh hơn 'longer' (lâu hơn).", words: [ {w:"longer", pos:"adv", ipa:"ˈlɔŋɡər"} ] },
    { role: "X", note: "Khác - mệnh đề so sánh, liên từ 'than' + chủ ngữ 'we' + động từ 'expected' (hơn chúng tôi dự kiến).", words: [ {w:"than", pos:"conj", ipa:"ðæn"}, {w:"we", pos:"pron", ipa:"wi"}, {w:"expected", pos:"v", ipa:"ɪkˈspɛktɪd"} ] }
  ]},
  263: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Can' đảo lên đầu tạo câu hỏi lời nhờ.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you', người được nhờ.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'print' (in).", words: [ {w:"print", pos:"v", ipa:"prɪnt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ chính 'copy' (thêm một bản).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"copy", pos:"n", ipa:"ˈkɑpi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'for' + đại từ tân ngữ 'me' (cho tôi).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"me", pos:"pron", ipa:"miː"} ] }
  ]},
  264: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'confirm' trong câu mệnh lệnh (xác nhận).", words: [ {w:"confirm", pos:"v", ipa:"kənˈfɝm"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the visitor's' (sở hữu cách) + 'arrival' (bổ nghĩa) + danh từ chính 'time' (giờ đến của khách).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"visitor's", pos:"n", ipa:"ˈvɪzətərz"}, {w:"arrival", pos:"n", ipa:"əˈraɪvəl"}, {w:"time", pos:"n", ipa:"taɪm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  265: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'checked', quá khứ đơn của 'check' (kiểm tra).", words: [ {w:"checked", pos:"v", ipa:"tʃɛkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'meeting' (bổ nghĩa) + danh từ chính 'room' (phòng họp).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"room", pos:"n", ipa:"ruːm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'before' + đại từ 'everyone' (trước mọi người).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] }
  ]},
  266: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is', chứa chủ ngữ 'She' và to be 'is' của thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - 'discussing', V-ing của thì hiện tại tiếp diễn (is discussing = đang thảo luận).", words: [ {w:"discussing", pos:"v", ipa:"dɪˈskʌsɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' + danh từ chính 'schedule' (lịch ngày mai).", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑːroʊz"}, {w:"schedule", pos:"n", ipa:"ˈskedʒuːl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'with' + 'her supervisor' (với người giám sát của cô ấy).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"her", pos:"det", ipa:"hər"}, {w:"supervisor", pos:"n", ipa:"ˈsuːpərvaɪzər"} ] }
  ]},
  267: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'organized', quá khứ đơn của 'organize' (sắp xếp).", words: [ {w:"organized", pos:"v", ipa:"ˈɔrɡəˌnaɪzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'all' + 'project' (bổ nghĩa) + danh từ chính 'documents' (tài liệu dự án).", words: [ {w:"all", pos:"det", ipa:"ɔl"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"}, {w:"documents", pos:"n", ipa:"ˈdɑkjəmənts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'alphabetically' (theo thứ tự bảng chữ cái).", words: [ {w:"alphabetically", pos:"adv", ipa:"ˌælfəˈbɛtɪkli"} ] }
  ]},
  268: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are', chứa chủ ngữ 'We' và to be 'are' của thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'welcoming', V-ing của thì hiện tại tiếp diễn (are welcoming = đang đón tiếp).", words: [ {w:"welcoming", pos:"v", ipa:"ˈwɛlkəmɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'customer'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nguồn gốc, 'from' + 'another city' (từ thành phố khác).", words: [ {w:"from", pos:"prep", ipa:"frəm"}, {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"city", pos:"n", ipa:"ˈsɪti"} ] }
  ]},
  269: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker' (đồng nghiệp).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', quá khứ đơn của 'solve' (giải quyết).", words: [ {w:"solved", pos:"v", ipa:"sɑlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'issue' (vấn đề).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"issue", pos:"n", ipa:"ˈɪʃu"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ, 'very' nhấn mạnh 'quickly' (rất nhanh).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"quickly", pos:"adv", ipa:"ˈkwɪkli"} ] }
  ]},
  270: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + 'office coffee' (bổ nghĩa) + danh từ chính 'machine' (máy pha cà phê của văn phòng).", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"coffee", pos:"n", ipa:"ˈkɔfi"}, {w:"machine", pos:"n", ipa:"məˈʃiːn"} ] },
    { role: "V", note: "Động từ (verb) - 'needs', hiện tại đơn ngôi thứ ba số ít; need + V-ing mang nghĩa bị động (cần được làm).", words: [ {w:"needs", pos:"v", ipa:"niːdz"} ] },
    { role: "O", note: "Tân ngữ (object) - V-ing 'cleaning' (needs cleaning = cần được lau chùi).", words: [ {w:"cleaning", pos:"v", ipa:"ˈkliːnɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  271: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'send' trong câu mệnh lệnh (gửi).", words: [ {w:"send", pos:"v", ipa:"sɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + quá khứ phân từ làm tính từ 'updated' + danh từ chính 'invitation' (thư mời đã cập nhật).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"updated", pos:"adj", ipa:"ʌpˈdeɪtɪd"}, {w:"invitation", pos:"n", ipa:"ˌɪnvəˈteɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian 'this afternoon' (chiều nay).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"afternoon", pos:"n", ipa:"ˌæftərˈnuːn"} ] }
  ]},
  272: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'remembered to' + động từ nguyên mẫu 'lock' (nhớ khóa), quá khứ đơn; remember to V = nhớ để làm.", words: [ {w:"remembered", pos:"v", ipa:"rɪˈmɛmbərd"}, {w:"to", pos:"part", ipa:"tə"}, {w:"lock", pos:"v", ipa:"lɑk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + 'office' (bổ nghĩa) + danh từ chính 'door' (mọi cửa văn phòng).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"door", pos:"n", ipa:"dɔr"} ] }
  ]},
  273: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete' (hoàn thành).", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'customer' (bổ nghĩa) + danh từ chính 'interview' (buổi phỏng vấn khách hàng).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'successfully' (thành công).", words: [ {w:"successfully", pos:"adv", ipa:"səkˈsɛsfəli"} ] }
  ]},
  274: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', quá khứ đơn của 'review' (xem lại).", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjuːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ chính 'work' (công việc hôm nay).", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"work", pos:"n", ipa:"wɝk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'before' + V-ing 'leaving' (trước khi rời đi).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"leaving", pos:"v", ipa:"ˈliːvɪŋ"} ] }
  ]},
  275: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'discussed', quá khứ đơn của 'discuss' (thảo luận).", words: [ {w:"discussed", pos:"v", ipa:"dɪˈskʌst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'several' + danh từ số nhiều 'ideas' (vài ý tưởng).", words: [ {w:"several", pos:"det", ipa:"ˈsɛvərəl"}, {w:"ideas", pos:"n", ipa:"aɪˈdiəz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' + danh từ 'lunchtime' (trong giờ ăn trưa).", words: [ {w:"during", pos:"prep", ipa:"ˈdʊrɪŋ"}, {w:"lunchtime", pos:"n", ipa:"ˈlʌntʃˌtaɪm"} ] }
  ]},
  276: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'team'.", words: [ {w:"Our", pos:"det", ipa:"ˈaʊər"}, {w:"team", pos:"n", ipa:"tiːm"} ] },
    { role: "V", note: "Động từ (verb) - 'celebrated', quá khứ đơn của 'celebrate' (ăn mừng).", words: [ {w:"celebrated", pos:"v", ipa:"ˈsɛləˌbreɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm V-ing 'finishing the project' (việc hoàn thành dự án).", words: [ {w:"finishing", pos:"v", ipa:"ˈfɪnɪʃɪŋ"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'together' (cùng nhau).", words: [ {w:"together", pos:"adv", ipa:"təˈɡɛðər"} ] }
  ]},
  277: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'accepted', quá khứ đơn của 'accept' (chấp nhận).", words: [ {w:"accepted", pos:"v", ipa:"ækˈsɛptɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + danh từ chính 'explanation' (lời giải thích).", words: [ {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"explanation", pos:"n", ipa:"ˌɛkspləˈneɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'without' + danh từ số nhiều 'complaints' (không phàn nàn).", words: [ {w:"without", pos:"prep", ipa:"wɪˈðaʊt"}, {w:"complaints", pos:"n", ipa:"kəmˈpleɪnts"} ] }
  ]},
  278: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Could' đảo lên đầu, lời nhờ lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you', người được nhờ.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'reserve' (đặt trước).", words: [ {w:"reserve", pos:"v", ipa:"rɪˈzɝv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'enough' (đủ) + danh từ số nhiều 'seats' (chỗ ngồi).", words: [ {w:"enough", pos:"det", ipa:"ɪˈnʌf"}, {w:"seats", pos:"n", ipa:"siːts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'for' + đại từ 'everyone' (cho mọi người).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] }
  ]},
  279: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'organize' trong câu mệnh lệnh (sắp xếp).", words: [ {w:"organize", pos:"v", ipa:"ˈɔrɡəˌnaɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'meeting' (bổ nghĩa) + danh từ chính 'materials' (tài liệu cuộc họp).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"materials", pos:"n", ipa:"məˈtɪriəlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'carefully' (cẩn thận).", words: [ {w:"carefully", pos:"adv", ipa:"ˈkɛrfəli"} ] }
  ]},
  280: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'found', quá khứ đơn của 'find' (tìm thấy, phát hiện).", words: [ {w:"found", pos:"v", ipa:"faʊnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'mistake' (một lỗi).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"mistake", pos:"n", ipa:"mɪˈsteɪk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'in' + 'the schedule' (trong lịch trình).", words: [ {w:"in", pos:"prep", ipa:"ɪn"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] }
  ]},
  281: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is', chứa chủ ngữ 'She' và to be 'is' của thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - 'preparing', V-ing của thì hiện tại tiếp diễn (is preparing = đang chuẩn bị).", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'welcome' (bổ nghĩa) + danh từ số nhiều 'packs' (bộ quà/tài liệu chào mừng).", words: [ {w:"welcome", pos:"n", ipa:"ˈwɛlkəm"}, {w:"packs", pos:"n", ipa:"pæks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ đối tượng, 'for' + tính từ 'new' + danh từ số nhiều 'employees' (cho nhân viên mới).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"new", pos:"adj", ipa:"nuː"}, {w:"employees", pos:"n", ipa:"ɛmˈplɔɪiz"} ] }
  ]},
  282: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'checked', quá khứ đơn của 'check' (kiểm tra).", words: [ {w:"checked", pos:"v", ipa:"tʃɛkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'item' (mọi món hàng).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"item", pos:"n", ipa:"ˈaɪtəm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh từ 'delivery' (trước khi giao hàng).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"delivery", pos:"n", ipa:"dɪˈlɪvəri"} ] }
  ]},
  283: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are', chứa chủ ngữ 'We' và to be 'are' của thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'looking for' (tìm kiếm), V-ing của thì hiện tại tiếp diễn; 'for' là giới từ đi kèm động từ.", words: [ {w:"looking", pos:"v", ipa:"ˈlʊkɪŋ"}, {w:"for", pos:"prep", ipa:"fɔr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ so sánh hơn 'larger' + 'meeting' (bổ nghĩa) + danh từ chính 'room' (phòng họp lớn hơn).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"larger", pos:"adj", ipa:"ˈlɑrdʒər"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"room", pos:"n", ipa:"ruːm"} ] }
  ]},
  284: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'supervisor' (người giám sát).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"supervisor", pos:"n", ipa:"ˈsuːpərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'appreciated', quá khứ đơn của 'appreciate' (đánh giá cao).", words: [ {w:"appreciated", pos:"v", ipa:"əˈpriʃiˌeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + tính từ 'careful' + danh từ chính 'preparation' (sự chuẩn bị kỹ lưỡng).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"careful", pos:"adj", ipa:"ˈkɛrfəl"}, {w:"preparation", pos:"n", ipa:"ˌprɛpəˈreɪʃən"} ] }
  ]},
  285: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - 'looked', động từ nối quá khứ của 'look' (trông có vẻ).", words: [ {w:"looked", pos:"v", ipa:"lʊkt"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ so sánh hơn 'cleaner' (sạch hơn).", words: [ {w:"cleaner", pos:"adj", ipa:"ˈklinər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + 'the renovation' (sau khi cải tạo).", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"renovation", pos:"n", ipa:"ˌrɛnəˈveɪʃən"} ] }
  ]},
  286: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'keep' trong câu mệnh lệnh (giữ).", words: [ {w:"keep", pos:"v", ipa:"kiːp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + 'work' (bổ nghĩa) + danh từ chính 'area' (khu vực làm việc).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"work", pos:"n", ipa:"wɝk"}, {w:"area", pos:"n", ipa:"ˈɛriə"} ] },
    { role: "C", note: "Bổ ngữ tân ngữ (object complement) - tính từ 'organized' (ngăn nắp); keep sth + adj.", words: [ {w:"organized", pos:"adj", ipa:"ˈɔrɡəˌnaɪzd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ tần suất 'daily' (hằng ngày).", words: [ {w:"daily", pos:"adv", ipa:"ˈdeɪli"} ] }
  ]},
  287: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', quá khứ đơn của 'review' (xem lại).", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjuːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'presentation' (bài thuyết trình).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'before' + cụm V-ing 'sharing it online' (trước khi chia sẻ nó lên mạng); 'online' trạng từ.", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"sharing", pos:"v", ipa:"ˈʃɛrɪŋ"}, {w:"it", pos:"pron", ipa:"ɪt"}, {w:"online", pos:"adv", ipa:"ˌɑnˈlaɪn"} ] }
  ]},
  288: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'update' trong câu mệnh lệnh (cập nhật).", words: [ {w:"update", pos:"v", ipa:"ʌpˈdeɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'customer' (bổ nghĩa) + danh từ chính 'list' (danh sách khách hàng).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"list", pos:"n", ipa:"lɪst"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + 'tomorrow' (trước ngày mai).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"tomorrow", pos:"n", ipa:"təˈmɑroʊ"} ] }
  ]},
  289: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are', chứa chủ ngữ 'We' và to be 'are' của thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'organizing', V-ing của thì hiện tại tiếp diễn (are organizing = đang tổ chức).", words: [ {w:"organizing", pos:"v", ipa:"ˈɔrɡəˌnaɪzɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'workshop' (buổi hội thảo).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"workshop", pos:"n", ipa:"ˈwɝkˌʃɑp"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ đối tượng, 'for' + tính từ 'new' + danh từ số nhiều 'employees' (cho nhân viên mới).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"new", pos:"adj", ipa:"nuː"}, {w:"employees", pos:"n", ipa:"ɛmˈplɔɪiz"} ] }
  ]},
  290: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete' (hoàn thành).", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'budget' (bổ nghĩa) + danh từ chính 'review' (đợt rà soát ngân sách).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"budget", pos:"n", ipa:"ˈbʌdʒɪt"}, {w:"review", pos:"n", ipa:"rɪˈvju"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'ahead of' + danh từ 'schedule' (ahead of schedule = sớm hơn kế hoạch).", words: [ {w:"ahead", pos:"adv", ipa:"əˈhɛd"}, {w:"of", pos:"prep", ipa:"əv"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] }
  ]},
  291: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại hoàn thành 'has + V3' (has submitted = đã nộp); trạng từ 'already' (đã rồi) chen giữa trợ động từ và V3.", words: [ {w:"has", pos:"aux", ipa:"hæz"}, {w:"already", pos:"adv", ipa:"ɔlˈrɛdi"}, {w:"submitted", pos:"v", ipa:"səbˈmɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'travel' (bổ nghĩa) + danh từ chính 'request' (yêu cầu công tác).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"travel", pos:"n", ipa:"ˈtrævəl"}, {w:"request", pos:"n", ipa:"rɪˈkwɛst"} ] }
  ]},
  292: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'suggested', quá khứ đơn, theo sau là V-ing (suggest + V-ing = đề xuất làm gì).", words: [ {w:"suggested", pos:"v", ipa:"səˈdʒɛstɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm V-ing 'improving our communication skills' (việc cải thiện kỹ năng giao tiếp của chúng tôi).", words: [ {w:"improving", pos:"v", ipa:"ɪmˈpruvɪŋ"}, {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"communication", pos:"n", ipa:"kəˌmjunəˈkeɪʃən"}, {w:"skills", pos:"n", ipa:"skɪlz"} ] }
  ]},
  293: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'appreciated', quá khứ đơn của 'appreciate' (đánh giá cao).", words: [ {w:"appreciated", pos:"v", ipa:"əˈpriʃiˌeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + tính từ 'professional' + danh từ chính 'attitude' (thái độ chuyên nghiệp).", words: [ {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"professional", pos:"adj", ipa:"prəˈfɛʃənəl"}, {w:"attitude", pos:"n", ipa:"ˈætəˌtud"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  294: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Can' đảo lên đầu tạo câu hỏi lời nhờ.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you', người được nhờ.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'explain' (giải thích).", words: [ {w:"explain", pos:"v", ipa:"ɪkˈspleɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + quá khứ phân từ làm tính từ 'updated' + danh từ chính 'schedule' (lịch đã cập nhật).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"updated", pos:"adj", ipa:"ʌpˈdeɪtɪd"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ 'once more' (thêm một lần nữa).", words: [ {w:"once", pos:"adv", ipa:"wʌns"}, {w:"more", pos:"adv", ipa:"mɔr"} ] }
  ]},
  295: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'team'.", words: [ {w:"Our", pos:"det", ipa:"ˈaʊər"}, {w:"team", pos:"n", ipa:"tiːm"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', quá khứ đơn của 'solve' (giải quyết).", words: [ {w:"solved", pos:"v", ipa:"sɑlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'several' + danh từ số nhiều 'problems' (vài vấn đề).", words: [ {w:"several", pos:"det", ipa:"ˈsɛvərəl"}, {w:"problems", pos:"n", ipa:"ˈprɑbləmz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian 'this morning' (sáng nay).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"morning", pos:"n", ipa:"ˈmɔrnɪŋ"} ] }
  ]},
  296: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'upload' trong câu mệnh lệnh (tải lên).", words: [ {w:"upload", pos:"v", ipa:"ʌpˈloʊd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'meeting' (bổ nghĩa) + danh từ số nhiều 'notes' (biên bản cuộc họp).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"notes", pos:"n", ipa:"noʊts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian 'this afternoon' (chiều nay).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"afternoon", pos:"n", ipa:"ˌæftərˈnuːn"} ] }
  ]},
  297: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại hoàn thành 'have + V3' (have finished = đã làm xong), theo sau là V-ing.", words: [ {w:"have", pos:"aux", ipa:"hæv"}, {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm V-ing 'reviewing every application' (việc xem xét mọi hồ sơ ứng tuyển).", words: [ {w:"reviewing", pos:"v", ipa:"rɪˈvjuɪŋ"}, {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"application", pos:"n", ipa:"ˌæpləˈkeɪʃən"} ] }
  ]},
  298: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is', chứa chủ ngữ 'She' và to be 'is' của thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - 'preparing', V-ing của thì hiện tại tiếp diễn (is preparing = đang chuẩn bị).", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'welcome' (bổ nghĩa) + danh từ số nhiều 'emails' (email chào mừng).", words: [ {w:"welcome", pos:"n", ipa:"ˈwɛlkəm"}, {w:"emails", pos:"n", ipa:"ˈiːˌmeɪlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ đối tượng, 'for' + tính từ 'new' + danh từ số nhiều 'employees' (cho nhân viên mới).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"new", pos:"adj", ipa:"nuː"}, {w:"employees", pos:"n", ipa:"ɛmˈplɔɪiz"} ] }
  ]},
  299: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'replaced', quá khứ đơn của 'replace' (thay thế).", words: [ {w:"replaced", pos:"v", ipa:"rɪˈpleɪst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + quá khứ phân từ làm tính từ 'broken' (bị hỏng) + danh từ chính 'keyboard' (bàn phím).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"broken", pos:"adj", ipa:"ˈbroʊkən"}, {w:"keyboard", pos:"n", ipa:"ˈkiːˌbɔrd"} ] }
  ]},
  300: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'need to' + động từ nguyên mẫu 'improve' (cần cải thiện).", words: [ {w:"need", pos:"v", ipa:"niːd"}, {w:"to", pos:"part", ipa:"tə"}, {w:"improve", pos:"v", ipa:"ɪmˈpruv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + 'customer' (bổ nghĩa) + danh từ chính 'service' (dịch vụ khách hàng).", words: [ {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"service", pos:"n", ipa:"ˈsɝvɪs"} ] }
  ]},
  301: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'meeting'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] },
    { role: "V", note: "Động từ (verb) - 'covered', quá khứ đơn của 'cover' (đề cập, bao quát).", words: [ {w:"covered", pos:"v", ipa:"ˈkʌvərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + tính từ 'important' + danh từ 'project' (bổ nghĩa) + danh từ chính 'update'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"important", pos:"adj", ipa:"ɪmˈpɔrtənt"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"}, {w:"update", pos:"n", ipa:"ʌpˈdeɪt"} ] }
  ]},
  302: { parts: [
    { role: "V", note: "Trợ động từ khuyết thiếu (modal) - 'Could' đảo lên đầu câu hỏi, dùng để đề nghị/nhờ vả lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'check' ở dạng nguyên mẫu sau trợ động từ khuyết thiếu.", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'for' + danh từ 'mistakes' (check sth for mistakes = kiểm tra lỗi trong cái gì).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"mistakes", pos:"n", ipa:"mɪˈsteɪks"} ] }
  ]},
  303: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'coworker' (đồng nghiệp).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', quá khứ đơn của 'solve' (giải quyết).", words: [ {w:"solved", pos:"v", ipa:"sɑlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'software' (bổ nghĩa) + danh từ chính 'issue' (sự cố).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"software", pos:"n", ipa:"ˈsɔftˌwɛr"}, {w:"issue", pos:"n", ipa:"ˈɪʃu"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday', hợp với thì quá khứ đơn.", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  304: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'interviewer' (người phỏng vấn).", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"interviewer", pos:"n", ipa:"ˈɪntərˌvjuər"} ] },
    { role: "V", note: "Động từ (verb) - 'welcomed', quá khứ đơn của 'welcome' (chào đón).", words: [ {w:"welcomed", pos:"v", ipa:"ˈwɛlkəmd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'candidate' (ứng viên).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"candidate", pos:"n", ipa:"ˈkændəˌdeɪt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'politely' (một cách lịch sự).", words: [ {w:"politely", pos:"adv", ipa:"pəˈlaɪtli"} ] }
  ]},
  305: { parts: [
    { role: "X", note: "Khác - từ lịch sự 'Please' (vui lòng), mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'keep' ở dạng nguyên mẫu, câu mệnh lệnh (imperative).", words: [ {w:"keep", pos:"v", ipa:"kip"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'phone'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"phone", pos:"n", ipa:"foʊn"} ] },
    { role: "C", note: "Bổ ngữ cho tân ngữ (object complement) - tính từ 'available' (keep sth + adj = giữ cái gì ở trạng thái nào).", words: [ {w:"available", pos:"adj", ipa:"əˈveɪləbəl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'afternoon'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"afternoon", pos:"n", ipa:"ˌæftərˈnun"} ] }
  ]},
  306: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'more' + danh từ không đếm được 'information', bổ nghĩa bởi cụm giới từ 'about this project'.", words: [ {w:"more", pos:"det", ipa:"mɔr"}, {w:"information", pos:"n", ipa:"ˌɪnfərˈmeɪʃən"}, {w:"about", pos:"prep", ipa:"əˈbaʊt"}, {w:"this", pos:"det", ipa:"ðɪs"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"} ] }
  ]},
  307: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete' (hoàn thành).", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (thêm một) + 'customer satisfaction' (bổ nghĩa) + danh từ chính 'survey' (khảo sát).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"satisfaction", pos:"n", ipa:"ˌsætɪsˈfækʃən"}, {w:"survey", pos:"n", ipa:"ˈsɝveɪ"} ] }
  ]},
  308: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'attended', quá khứ đơn của 'attend' (tham dự).", words: [ {w:"attended", pos:"v", ipa:"əˈtɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ 'training' (bổ nghĩa) + danh từ chính 'session' (buổi).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"session", pos:"n", ipa:"ˈsɛʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + 'month'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"month", pos:"n", ipa:"mʌnθ"} ] }
  ]},
  309: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; 'are + preparing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'preparing' (V-ing) của 'prepare' (chuẩn bị).", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'office'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "A", note: "Trạng ngữ chỉ mục đích (adverbial of purpose) - giới từ 'for' + sở hữu cách 'tomorrow's' (của ngày mai) + danh từ 'visitors'.", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"visitors", pos:"n", ipa:"ˈvɪzətərz"} ] }
  ]},
  310: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'supervisor' (trưởng nhóm).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"supervisor", pos:"n", ipa:"ˈsupərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'approved', quá khứ đơn của 'approve' (phê duyệt).", words: [ {w:"approved", pos:"v", ipa:"əˈpruvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'updated' (quá khứ phân từ dùng như tính từ) + danh từ 'work' (bổ nghĩa) + danh từ chính 'plan'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"updated", pos:"adj", ipa:"ʌpˈdeɪtɪd"}, {w:"work", pos:"n", ipa:"wɝk"}, {w:"plan", pos:"n", ipa:"plæn"} ] }
  ]},
  311: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ nối (linking verb) - 'became', quá khứ của 'become' (trở nên).", words: [ {w:"became", pos:"v", ipa:"bɪˈkeɪm"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ so sánh hơn 'quieter' (yên tĩnh hơn), 'much' nhấn mạnh mức độ.", words: [ {w:"much", pos:"adv", ipa:"mʌtʃ"}, {w:"quieter", pos:"adj", ipa:"ˈkwaɪətər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + danh từ 'lunch'.", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] }
  ]},
  312: { parts: [
    { role: "V", note: "Trợ động từ khuyết thiếu (modal) - 'Can' đảo lên đầu câu hỏi, dùng để đề nghị/nhờ vả lịch sự.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'we'.", words: [ {w:"we", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'review' ở dạng nguyên mẫu sau trợ động từ khuyết thiếu.", words: [ {w:"review", pos:"v", ipa:"rɪˈvju"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'project'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'together' (cùng nhau) và 'later' (lát nữa, sau).", words: [ {w:"together", pos:"adv", ipa:"təˈɡɛðər"}, {w:"later", pos:"adv", ipa:"ˈleɪtər"} ] }
  ]},
  313: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'customer' (bổ nghĩa) + danh từ chính 'database'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"database", pos:"n", ipa:"ˈdeɪtəˌbeɪs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'successfully' (thành công).", words: [ {w:"successfully", pos:"adv", ipa:"səkˈsɛsfəli"} ] }
  ]},
  314: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'receptionist' (lễ tân).", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"receptionist", pos:"n", ipa:"rɪˈsɛpʃənɪst"} ] },
    { role: "V", note: "Động từ (verb) - 'arranged', quá khứ đơn của 'arrange' (sắp xếp).", words: [ {w:"arranged", pos:"v", ipa:"əˈreɪndʒd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'transportation' (phương tiện đi lại).", words: [ {w:"transportation", pos:"n", ipa:"ˌtrænspərˈteɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'for' + 'the visitors', chỉ người được hưởng.", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"visitors", pos:"n", ipa:"ˈvɪzətərz"} ] }
  ]},
  315: { parts: [
    { role: "X", note: "Khác - từ lịch sự 'Please' (vui lòng), mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'check' ở dạng nguyên mẫu, câu mệnh lệnh (imperative).", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'microphone'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"microphone", pos:"n", ipa:"ˈmaɪkrəˌfoʊn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + 'the meeting'.", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] }
  ]},
  316: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot', quá khứ đơn của 'forget'.", words: [ {w:"forgot", pos:"v", ipa:"fərˈɡɑt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm to-infinitive 'to update the visitor register' (forget to V = quên làm gì); 'visitor register' = sổ đăng ký khách.", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"update", pos:"v", ipa:"ʌpˈdeɪt"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"visitor", pos:"n", ipa:"ˈvɪzətər"}, {w:"register", pos:"n", ipa:"ˈrɛdʒɪstər"} ] }
  ]},
  317: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; 'is + reviewing' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewing' (V-ing) của 'review' (xem xét).", words: [ {w:"reviewing", pos:"v", ipa:"rɪˈvjuɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ 'interview' (bổ nghĩa) + danh từ chính 'feedback'.", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"}, {w:"feedback", pos:"n", ipa:"ˈfidˌbæk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'carefully' (cẩn thận).", words: [ {w:"carefully", pos:"adv", ipa:"ˈkɛrfəli"} ] }
  ]},
  318: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ đơn của 'answer'.", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + sở hữu cách 'customer's' (của khách hàng) + danh từ chính 'questions'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer's", pos:"n", ipa:"ˈkʌstəmərz"}, {w:"questions", pos:"n", ipa:"ˈkwɛstʃənz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'confidently' (tự tin).", words: [ {w:"confidently", pos:"adv", ipa:"ˈkɑnfədəntli"} ] }
  ]},
  319: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'have' (trợ động từ) + quá khứ phân từ 'scheduled', thì hiện tại hoàn thành (đã lên lịch).", words: [ {w:"have", pos:"aux", ipa:"hæv"}, {w:"scheduled", pos:"v", ipa:"ˈskɛdʒuld"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'additional' (bổ sung) + danh từ chính 'training'.", words: [ {w:"additional", pos:"adj", ipa:"əˈdɪʃənəl"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'next' + 'week' (tuần tới).", words: [ {w:"next", pos:"det", ipa:"nɛkst"}, {w:"week", pos:"n", ipa:"wik"} ] }
  ]},
  320: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'desk'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"desk", pos:"n", ipa:"dɛsk"} ] },
    { role: "V", note: "Động từ (verb) - 'needs', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"needs", pos:"v", ipa:"nidz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ so sánh hơn 'better' + danh từ chính 'organization' (sự sắp xếp).", words: [ {w:"better", pos:"adj", ipa:"ˈbɛtər"}, {w:"organization", pos:"n", ipa:"ˌɔrɡənəˈzeɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + 'week'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"week", pos:"n", ipa:"wik"} ] }
  ]},
  321: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'preferred', quá khứ đơn của 'prefer' (thích hơn).", words: [ {w:"preferred", pos:"v", ipa:"prɪˈfɝd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'an' + tính từ so sánh hơn 'earlier' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'time'.", words: [ {w:"an", pos:"det", ipa:"ən"}, {w:"earlier", pos:"adj", ipa:"ˈɝliər"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  322: { parts: [
    { role: "V", note: "Trợ động từ khuyết thiếu (modal) - 'Can' đảo lên đầu câu hỏi, dùng để đề nghị/nhờ vả lịch sự.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'borrow' (mượn) ở dạng nguyên mẫu sau trợ động từ khuyết thiếu.", words: [ {w:"borrow", pos:"v", ipa:"ˈbɑroʊ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'meeting room' (phòng họp).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"room", pos:"n", ipa:"rum"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'later'.", words: [ {w:"later", pos:"adv", ipa:"ˈleɪtər"} ] }
  ]},
  323: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'discussion'.", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"discussion", pos:"n", ipa:"dɪˈskʌʃən"} ] },
    { role: "V", note: "Động từ (verb) - 'helped', quá khứ đơn của 'help'.", words: [ {w:"helped", pos:"v", ipa:"hɛlpt"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everyone' (mọi người).", words: [ {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] },
    { role: "C", note: "Bổ ngữ cho tân ngữ (object complement) - động từ nguyên mẫu không 'to' 'understand' + 'the problem' (help sb do sth = giúp ai làm gì).", words: [ {w:"understand", pos:"v", ipa:"ˌʌndərˈstænd"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"problem", pos:"n", ipa:"ˈprɑbləm"} ] }
  ]},
  324: { parts: [
    { role: "X", note: "Khác - từ lịch sự 'Please' (vui lòng), mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'submit' ở dạng nguyên mẫu, câu mệnh lệnh (imperative). Submit = nộp.", words: [ {w:"submit", pos:"v", ipa:"səbˈmɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ 'expense' (bổ nghĩa) + danh từ chính 'form' (biểu mẫu chi phí).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"expense", pos:"n", ipa:"ɪkˈspɛns"}, {w:"form", pos:"n", ipa:"fɔrm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời hạn, 'before' + danh từ riêng 'Friday'.", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"Friday", pos:"n", ipa:"ˈfraɪdeɪ"} ] }
  ]},
  325: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'checked', quá khứ đơn của 'check'.", words: [ {w:"checked", pos:"v", ipa:"tʃɛkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'office' (bổ nghĩa) + danh từ không đếm được 'equipment'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"equipment", pos:"n", ipa:"ɪˈkwɪpmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + 'morning'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"morning", pos:"n", ipa:"ˈmɔrnɪŋ"} ] }
  ]},
  326: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is'; 'is + preparing' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'preparing' (V-ing) của 'prepare'.", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ 'interview' (bổ nghĩa) + danh từ chính 'questions'.", words: [ {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"}, {w:"questions", pos:"n", ipa:"ˈkwɛstʃənz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'for' + danh từ 'tomorrow' (cho ngày mai).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"tomorrow", pos:"n", ipa:"təˈmɑroʊ"} ] }
  ]},
  327: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', quá khứ đơn của 'review'.", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjud"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'customer' (bổ nghĩa) + danh từ chính 'records' (hồ sơ).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"records", pos:"n", ipa:"ˈrɛkərdz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'carefully', 'very' nhấn mạnh.", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"carefully", pos:"adv", ipa:"ˈkɛrfəli"} ] }
  ]},
  328: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are'; 'are + collecting' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'collecting' (V-ing) của 'collect' (thu thập).", words: [ {w:"collecting", pos:"v", ipa:"kəˈlɛktɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'suggestions' (ý kiến đề xuất).", words: [ {w:"suggestions", pos:"n", ipa:"səɡˈdʒɛstʃənz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nguồn, 'from' + 'every department'.", words: [ {w:"from", pos:"prep", ipa:"frəm"}, {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"department", pos:"n", ipa:"dɪˈpɑrtmənt"} ] }
  ]},
  329: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'appreciated', quá khứ đơn của 'appreciate' (ghi nhận, trân trọng).", words: [ {w:"appreciated", pos:"v", ipa:"əˈpriʃiˌeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + sở hữu cách 'team's' (của nhóm) + tính từ 'hard' + danh từ chính 'work' (hard work = sự nỗ lực).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"team's", pos:"n", ipa:"timz"}, {w:"hard", pos:"adj", ipa:"hɑrd"}, {w:"work", pos:"n", ipa:"wɝk"} ] }
  ]},
  330: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'printer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'finally' (cuối cùng), đứng trước động từ.", words: [ {w:"finally", pos:"adv", ipa:"ˈfaɪnəli"} ] },
    { role: "V", note: "Động từ (verb) - 'worked', quá khứ đơn của 'work' (hoạt động, chạy được).", words: [ {w:"worked", pos:"v", ipa:"wɝkt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'without' + 'any problems' (không gặp vấn đề gì).", words: [ {w:"without", pos:"prep", ipa:"wɪˈðaʊt"}, {w:"any", pos:"det", ipa:"ˈɛni"}, {w:"problems", pos:"n", ipa:"ˈprɑbləmz"} ] }
  ]},
  331: { parts: [
    { role: "V", note: "Trợ động từ khuyết thiếu (modal) - 'Could' đảo lên đầu câu hỏi, dùng để đề nghị/nhờ vả lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'remind' (nhắc) ở dạng nguyên mẫu sau trợ động từ khuyết thiếu.", words: [ {w:"remind", pos:"v", ipa:"rɪˈmaɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everyone'.", words: [ {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'about' + sở hữu cách 'today's' + 'meeting' (remind sb about sth = nhắc ai về việc gì).", words: [ {w:"about", pos:"prep", ipa:"əˈbaʊt"}, {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] }
  ]},
  332: { parts: [
    { role: "X", note: "Khác - từ lịch sự 'Please' (vui lòng), mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'keep' ở dạng nguyên mẫu, câu mệnh lệnh (imperative).", words: [ {w:"keep", pos:"v", ipa:"kip"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'conference room' (phòng hội nghị).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"conference", pos:"n", ipa:"ˈkɑnfərəns"}, {w:"room", pos:"n", ipa:"rum"} ] },
    { role: "C", note: "Bổ ngữ cho tân ngữ (object complement) - tính từ 'tidy' (gọn gàng); keep sth + adj.", words: [ {w:"tidy", pos:"adj", ipa:"ˈtaɪdi"} ] }
  ]},
  333: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'assignment' (nhiệm vụ được giao).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"assignment", pos:"n", ipa:"əˈsaɪnmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + 'the deadline' (hạn chót).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"deadline", pos:"n", ipa:"ˈdɛdˌlaɪn"} ] }
  ]},
  334: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'recommended', quá khứ đơn của 'recommend' (giới thiệu, đề xuất).", words: [ {w:"recommended", pos:"v", ipa:"ˌrɛkəˈmɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'useful' + danh từ 'training' (bổ nghĩa) + danh từ chính 'program'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"useful", pos:"adj", ipa:"ˈjusfəl"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"program", pos:"n", ipa:"ˈproʊɡræm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday'.", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  335: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'prepared', quá khứ đơn của 'prepare'.", words: [ {w:"prepared", pos:"v", ipa:"prɪˈpɛrd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'presentation' (bài thuyết trình).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"} ] },
    { role: "A", note: "Trạng ngữ chỉ cách thức (adverbial of manner) - cụm giới từ 'with' + 'great care' (with great care = rất cẩn thận).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"great", pos:"adj", ipa:"ɡreɪt"}, {w:"care", pos:"n", ipa:"kɛr"} ] }
  ]},
  336: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are'; 'are + reviewing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewing' (V-ing) của 'review'.", words: [ {w:"reviewing", pos:"v", ipa:"rɪˈvjuɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'monthly' + danh từ 'sales' (bổ nghĩa) + danh từ chính 'performance' (kết quả).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"monthly", pos:"adj", ipa:"ˈmʌnθli"}, {w:"sales", pos:"n", ipa:"seɪlz"}, {w:"performance", pos:"n", ipa:"pərˈfɔrməns"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'together' (cùng nhau).", words: [ {w:"together", pos:"adv", ipa:"təˈɡɛðər"} ] }
  ]},
  337: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'identified', quá khứ đơn của 'identify' (phát hiện, xác định).", words: [ {w:"identified", pos:"v", ipa:"aɪˈdɛntəˌfaɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'missing' (bị thiếu) + danh từ chính 'document'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"missing", pos:"adj", ipa:"ˈmɪsɪŋ"}, {w:"document", pos:"n", ipa:"ˈdɑkjəmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'immediately' (ngay lập tức).", words: [ {w:"immediately", pos:"adv", ipa:"ɪˈmidiətli"} ] }
  ]},
  338: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'thanked', quá khứ đơn của 'thank'.", words: [ {w:"thanked", pos:"v", ipa:"θæŋkt"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ tân ngữ 'us'.", words: [ {w:"us", pos:"pron", ipa:"ʌs"} ] },
    { role: "A", note: "Trạng ngữ chỉ lý do (adverbial of reason) - cụm giới từ 'for' + 'our support' (thank sb for sth = cảm ơn ai vì điều gì).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"our", pos:"det", ipa:"aʊr"}, {w:"support", pos:"n", ipa:"səˈpɔrt"} ] }
  ]},
  339: { parts: [
    { role: "V", note: "Trợ động từ khuyết thiếu (modal) - 'Can' đảo lên đầu câu hỏi, dùng để đề nghị/nhờ vả lịch sự.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'send' ở dạng nguyên mẫu sau trợ động từ khuyết thiếu.", words: [ {w:"send", pos:"v", ipa:"sɛnd"} ] },
    { role: "O", note: "Tân ngữ gián tiếp (indirect object) - đại từ tân ngữ 'me' (người nhận).", words: [ {w:"me", pos:"pron", ipa:"mi"} ] },
    { role: "O", note: "Tân ngữ trực tiếp (direct object) - cụm danh từ, 'the' + 'updated' (đã cập nhật) + danh từ chính 'contract'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"updated", pos:"adj", ipa:"ʌpˈdeɪtɪd"}, {w:"contract", pos:"n", ipa:"ˈkɑntrækt"} ] }
  ]},
  340: { parts: [
    { role: "X", note: "Khác - từ lịch sự 'Please' (vui lòng), mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'complete' ở dạng nguyên mẫu, câu mệnh lệnh (imperative).", words: [ {w:"complete", pos:"v", ipa:"kəmˈplit"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'profile' (hồ sơ).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"profile", pos:"n", ipa:"ˈproʊfaɪl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + 'the interview'.", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"the", pos:"det", ipa:"ði"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"} ] }
  ]},
  341: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'received', quá khứ đơn của 'receive' (nhận được).", words: [ {w:"received", pos:"v", ipa:"rɪˈsivd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'excellent' + danh từ không đếm được 'feedback'.", words: [ {w:"excellent", pos:"adj", ipa:"ˈɛksələnt"}, {w:"feedback", pos:"n", ipa:"ˈfidˌbæk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nguồn, 'from' + 'my manager'.", words: [ {w:"from", pos:"prep", ipa:"frəm"}, {w:"my", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] }
  ]},
  342: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is'; 'is + updating' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'updating' (V-ing) của 'update' (cập nhật).", words: [ {w:"updating", pos:"v", ipa:"ʌpˈdeɪtɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'employee' (bổ nghĩa) + danh từ chính 'handbook' (sổ tay).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"employee", pos:"n", ipa:"ɛmˈplɔɪi"}, {w:"handbook", pos:"n", ipa:"ˈhændˌbʊk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + 'week'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"week", pos:"n", ipa:"wik"} ] }
  ]},
  343: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'invited', quá khứ đơn của 'invite' (mời).", words: [ {w:"invited", pos:"v", ipa:"ɪnˈvaɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everyone'.", words: [ {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'to' + sở hữu cách 'tomorrow's' + 'workshop' (invite sb to sth = mời ai tới đâu).", words: [ {w:"to", pos:"prep", ipa:"tə"}, {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"workshop", pos:"n", ipa:"ˈwɝkˌʃɑp"} ] }
  ]},
  344: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', quá khứ đơn của 'solve'.", words: [ {w:"solved", pos:"v", ipa:"sɑlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh động từ 'scheduling' (bổ nghĩa, việc xếp lịch) + danh từ chính 'problem'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"scheduling", pos:"n", ipa:"ˈskɛdʒəlɪŋ"}, {w:"problem", pos:"n", ipa:"ˈprɑbləm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'together'.", words: [ {w:"together", pos:"adv", ipa:"təˈɡɛðər"} ] }
  ]},
  345: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'supervisor'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"supervisor", pos:"n", ipa:"ˈsuːpərvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'encourages' (khuyến khích), thêm -es vì chủ ngữ ngôi thứ ba số ít, thì hiện tại đơn.", words: [ {w:"encourages", pos:"v", ipa:"ɪnˈkɝːɪdʒɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ so sánh hơn 'better' + danh từ chính 'teamwork'.", words: [ {w:"better", pos:"adj", ipa:"ˈbɛtər"}, {w:"teamwork", pos:"n", ipa:"ˈtiːmwɝːk"} ] }
  ]},
  346: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ nối (linking verb) - 'looked' (trông có vẻ), quá khứ của 'look'.", words: [ {w:"looked", pos:"v", ipa:"lʊkt"} ] },
    { role: "C", note: "Bổ ngữ (complement) - so sánh hơn 'more welcoming' (thân thiện, dễ chịu hơn).", words: [ {w:"more", pos:"adv", ipa:"mɔr"}, {w:"welcoming", pos:"adj", ipa:"ˈwɛlkəmɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + danh từ 'decoration' (việc trang trí).", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"decoration", pos:"n", ipa:"ˌdɛkəˈreɪʃən"} ] }
  ]},
  347: { parts: [
    { role: "V", note: "Trợ động từ khuyết thiếu (modal) - 'Could' đảo lên đầu câu hỏi, dùng để đề nghị/nhờ vả lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'explain' ở dạng nguyên mẫu sau trợ động từ khuyết thiếu.", words: [ {w:"explain", pos:"v", ipa:"ɪkˈspleɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'customer' (bổ nghĩa) + danh từ chính 'requirements' (yêu cầu).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"requirements", pos:"n", ipa:"rɪˈkwaɪərmənts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'again' (lại, lần nữa).", words: [ {w:"again", pos:"adv", ipa:"əˈɡɛn"} ] }
  ]},
  348: { parts: [
    { role: "X", note: "Khác - từ lịch sự 'Please' (vui lòng), mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'prepare' ở dạng nguyên mẫu, câu mệnh lệnh (imperative).", words: [ {w:"prepare", pos:"v", ipa:"prɪˈpɛr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'enough' (đủ) + danh từ số nhiều 'handouts' (tài liệu phát tay).", words: [ {w:"enough", pos:"det", ipa:"ɪˈnʌf"}, {w:"handouts", pos:"n", ipa:"ˈhændaʊts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'for' + đại từ 'everyone'.", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] }
  ]},
  349: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', quá khứ đơn của 'update'.", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'project' (bổ nghĩa) + danh từ chính 'notes'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"}, {w:"notes", pos:"n", ipa:"noʊts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian 'yesterday afternoon' (chiều hôm qua).", words: [ {w:"yesterday", pos:"n", ipa:"ˈjɛstərdeɪ"}, {w:"afternoon", pos:"n", ipa:"ˌæftərˈnun"} ] }
  ]},
  350: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ đơn của 'answer' (trả lời).", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'email'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"email", pos:"n", ipa:"ˈiˌmeɪl"} ] },
    { role: "A", note: "Trạng ngữ chỉ thời gian (adverbial of time) - giới từ 'before' + V-ing 'leaving work' (rời chỗ làm, tan làm).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"leaving", pos:"v", ipa:"ˈlivɪŋ"}, {w:"work", pos:"n", ipa:"wɝk"} ] }
  ]},
  351: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'finished', quá khứ đơn của 'finish'.; finish + V-ing = làm xong việc gì.", words: [ {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm V-ing 'organizing the storage room' (sắp xếp phòng kho).", words: [ {w:"organizing", pos:"v", ipa:"ˈɔrɡəˌnaɪzɪŋ"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"storage", pos:"n", ipa:"ˈstɔrɪdʒ"}, {w:"room", pos:"n", ipa:"rum"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  352: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are'; 'are + planning' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'planning' (V-ing) của 'plan' (lên kế hoạch).", words: [ {w:"planning", pos:"v", ipa:"ˈplænɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + 'customer appreciation' (tri ân khách hàng, bổ nghĩa) + danh từ chính 'event'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"appreciation", pos:"n", ipa:"əˌpriʃiˈeɪʃən"}, {w:"event", pos:"n", ipa:"ɪˈvɛnt"} ] }
  ]},
  353: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'encouraged', quá khứ đơn của 'encourage' (khuyến khích).", words: [ {w:"encouraged", pos:"v", ipa:"ɪnˈkɝɪdʒd"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everyone'.", words: [ {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] },
    { role: "C", note: "Bổ ngữ cho tân ngữ (object complement) - to-infinitive 'to ask questions' (encourage sb to V = khuyến khích ai làm gì).", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"ask", pos:"v", ipa:"æsk"}, {w:"questions", pos:"n", ipa:"ˈkwɛstʃənz"} ] }
  ]},
  354: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'meeting'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] },
    { role: "V", note: "Động từ (verb) - 'produced', quá khứ đơn của 'produce' (tạo ra, đưa ra).", words: [ {w:"produced", pos:"v", ipa:"prəˈdust"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'several' (vài) + tính từ 'useful' + 'action' (bổ nghĩa) + danh từ chính 'plans'.", words: [ {w:"several", pos:"det", ipa:"ˈsɛvərəl"}, {w:"useful", pos:"adj", ipa:"ˈjusfəl"}, {w:"action", pos:"n", ipa:"ˈækʃən"}, {w:"plans", pos:"n", ipa:"plænz"} ] }
  ]},
  355: { parts: [
    { role: "V", note: "Trợ động từ khuyết thiếu (modal) - 'Can' đảo lên đầu câu hỏi, dùng để đề nghị/nhờ vả lịch sự.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'reserve' (đặt trước) ở dạng nguyên mẫu sau trợ động từ khuyết thiếu.", words: [ {w:"reserve", pos:"v", ipa:"rɪˈzɝv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'projector' (máy chiếu).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"projector", pos:"n", ipa:"prəˈdʒɛktər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'for' + danh từ 'tomorrow'.", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"tomorrow", pos:"n", ipa:"təˈmɑroʊ"} ] }
  ]},
  356: { parts: [
    { role: "X", note: "Khác - từ lịch sự 'Please' (vui lòng), mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'confirm' ở dạng nguyên mẫu, câu mệnh lệnh (imperative). Confirm = xác nhận.", words: [ {w:"confirm", pos:"v", ipa:"kənˈfɝm"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'availability' (thời gian rảnh).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"availability", pos:"n", ipa:"əˌveɪləˈbɪləti"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời hạn 'before noon' + trạng từ 'tomorrow' (trước trưa mai).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"noon", pos:"n", ipa:"nun"}, {w:"tomorrow", pos:"adv", ipa:"təˈmɑroʊ"} ] }
  ]},
  357: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'checked', quá khứ đơn của 'check'.", words: [ {w:"checked", pos:"v", ipa:"tʃɛkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'invitation' (thư mời).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"invitation", pos:"n", ipa:"ˌɪnvəˈteɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'carefully'.", words: [ {w:"carefully", pos:"adv", ipa:"ˈkɛrfəli"} ] }
  ]},
  358: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is'; 'is + discussing' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'discussing' (V-ing) của 'discuss' (thảo luận, không cần giới từ).", words: [ {w:"discussing", pos:"v", ipa:"dɪˈskʌsɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ 'customer' (bổ nghĩa) + danh từ chính 'feedback'.", words: [ {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"feedback", pos:"n", ipa:"ˈfidˌbæk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'with' + 'our supervisor' (với trưởng nhóm).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"our", pos:"det", ipa:"aʊr"}, {w:"supervisor", pos:"n", ipa:"ˈsupərˌvaɪzər"} ] }
  ]},
  359: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'organized', quá khứ đơn của 'organize' (sắp xếp).", words: [ {w:"organized", pos:"v", ipa:"ˈɔrɡəˌnaɪzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'office' (bổ nghĩa) + danh từ chính 'library'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"library", pos:"n", ipa:"ˈlaɪˌbrɛri"} ] },
    { role: "A", note: "Trạng ngữ chỉ cách thức (adverbial of manner) - trạng từ 'alphabetically' (theo thứ tự bảng chữ cái).", words: [ {w:"alphabetically", pos:"adv", ipa:"ˌælfəˈbɛtɪkli"} ] },
    { role: "A", note: "Trạng ngữ chỉ thời gian (adverbial of time) - trạng từ 'yesterday'.", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  360: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are'; 'are + welcoming' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'welcoming' (V-ing) của 'welcome' (chào đón).", words: [ {w:"welcoming", pos:"v", ipa:"ˈwɛlkəmɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ chính 'interns' (thực tập sinh) + cụm giới từ bổ nghĩa 'from another university'.", words: [ {w:"interns", pos:"n", ipa:"ˈɪnˌtɝnz"}, {w:"from", pos:"prep", ipa:"frəm"}, {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"university", pos:"n", ipa:"ˌjunəˈvɝsəti"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  361: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'checklist' (danh sách việc cần làm).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"checklist", pos:"n", ipa:"ˈtʃɛkˌlɪst"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'without' + danh từ 'reminders' (không cần nhắc nhở).", words: [ {w:"without", pos:"prep", ipa:"wɪˈðaʊt"}, {w:"reminders", pos:"n", ipa:"rɪˈmaɪndərz"} ] }
  ]},
  362: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ 'office' (bổ nghĩa) + 'air conditioner' (máy điều hòa).", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"air", pos:"n", ipa:"ɛr"}, {w:"conditioner", pos:"n", ipa:"kənˈdɪʃənər"} ] },
    { role: "V", note: "Động từ (verb) - 'stopped', quá khứ đơn của 'stop'.; stop + V-ing = ngừng làm gì.", words: [ {w:"stopped", pos:"v", ipa:"stɑpt"} ] },
    { role: "O", note: "Tân ngữ (object) - V-ing 'working' (hoạt động).", words: [ {w:"working", pos:"v", ipa:"ˈwɝkɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'suddenly' (đột ngột).", words: [ {w:"suddenly", pos:"adv", ipa:"ˈsʌdənli"} ] }
  ]},
  363: { parts: [
    { role: "X", note: "Khác - từ lịch sự 'Please' (vui lòng), mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'send' ở dạng nguyên mẫu, câu mệnh lệnh (imperative).", words: [ {w:"send", pos:"v", ipa:"sɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'revised' (đã chỉnh sửa, quá khứ phân từ dùng như tính từ) + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"revised", pos:"adj", ipa:"rɪˈvaɪzd"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh từ 'lunch'.", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] }
  ]},
  364: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'remembered', quá khứ đơn của 'remember'.", words: [ {w:"remembered", pos:"v", ipa:"rɪˈmɛmbərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every task' + cụm giới từ bổ nghĩa 'on today's schedule' (trong lịch hôm nay).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"task", pos:"n", ipa:"tæsk"}, {w:"on", pos:"prep", ipa:"ɑn"}, {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] }
  ]},
  365: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'orientation' (buổi định hướng) + cụm giới từ bổ nghĩa 'for new employees'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"orientation", pos:"n", ipa:"ˌɔriənˈteɪʃən"}, {w:"for", pos:"prep", ipa:"fɔr"}, {w:"new", pos:"adj", ipa:"nu"}, {w:"employees", pos:"n", ipa:"ɛmˈplɔɪiz"} ] }
  ]},
  366: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', quá khứ đơn của 'review'.", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjud"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'contract'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"contract", pos:"n", ipa:"ˈkɑntrækt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh từ 'approval' (sự phê duyệt).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"approval", pos:"n", ipa:"əˈpruvəl"} ] }
  ]},
  367: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are'; 'are + looking' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'looking' (V-ing) + giới từ 'for' (look for sth = tìm kiếm).", words: [ {w:"looking", pos:"v", ipa:"ˈlʊkɪŋ"}, {w:"for", pos:"prep", ipa:"fɔr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'better' + danh từ 'teamwork' (bổ nghĩa) + danh từ chính 'opportunities' (cơ hội).", words: [ {w:"better", pos:"adj", ipa:"ˈbɛtər"}, {w:"teamwork", pos:"n", ipa:"ˈtimˌwɝk"}, {w:"opportunities", pos:"n", ipa:"ˌɑpərˈtunətiz"} ] }
  ]},
  368: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'supervisor'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"supervisor", pos:"n", ipa:"ˈsupərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'noticed', quá khứ đơn của 'notice' (nhận ra).", words: [ {w:"noticed", pos:"v", ipa:"ˈnoʊtɪst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'improvement' (sự tiến bộ).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"improvement", pos:"n", ipa:"ɪmˈpruvmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'immediately' (ngay lập tức).", words: [ {w:"immediately", pos:"adv", ipa:"ɪˈmidiətli"} ] }
  ]},
  369: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'accepted', quá khứ đơn của 'accept' (chấp nhận).", words: [ {w:"accepted", pos:"v", ipa:"ækˈsɛptɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + tính từ 'new' + danh từ chính 'proposal' (đề xuất).", words: [ {w:"our", pos:"det", ipa:"aʊr"}, {w:"new", pos:"adj", ipa:"nu"}, {w:"proposal", pos:"n", ipa:"prəˈpoʊzəl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'happily' (vui vẻ).", words: [ {w:"happily", pos:"adv", ipa:"ˈhæpəli"} ] }
  ]},
  370: { parts: [
    { role: "X", note: "Khác - từ lịch sự 'Please' (vui lòng), mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'organize' ở dạng nguyên mẫu, câu mệnh lệnh (imperative).", words: [ {w:"organize", pos:"v", ipa:"ˈɔrɡəˌnaɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'documents'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"documents", pos:"n", ipa:"ˈdɑkjəmənts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'by' + 'project name' (theo tên dự án).", words: [ {w:"by", pos:"prep", ipa:"baɪ"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"}, {w:"name", pos:"n", ipa:"neɪm"} ] }
  ]},
  371: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'found', quá khứ đơn của 'find'.", words: [ {w:"found", pos:"v", ipa:"faʊnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ so sánh hơn 'faster' + danh từ chính 'way' (cách).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"faster", pos:"adj", ipa:"ˈfæstər"}, {w:"way", pos:"n", ipa:"weɪ"} ] },
    { role: "X", note: "Khác - to-infinitive bổ nghĩa cho danh từ 'way' (a way to V = cách để làm gì); 'file' (v) = lưu trữ, 'records' = hồ sơ.", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"file", pos:"v", ipa:"faɪl"}, {w:"records", pos:"n", ipa:"ˈrɛkərdz"} ] }
  ]},
  372: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is'; 'is + preparing' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'preparing' (V-ing) của 'prepare'.", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' + 'visitor welcome' (bổ nghĩa) + danh từ chính 'package' (bộ tài liệu chào đón khách).", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"visitor", pos:"n", ipa:"ˈvɪzətər"}, {w:"welcome", pos:"n", ipa:"ˈwɛlkəm"}, {w:"package", pos:"n", ipa:"ˈpækɪdʒ"} ] }
  ]},
  373: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ đơn của 'answer'.", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + sở hữu cách 'manager's' (của quản lý) + danh từ chính 'questions'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"manager's", pos:"n", ipa:"ˈmænɪdʒərz"}, {w:"questions", pos:"n", ipa:"ˈkwɛstʃənz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'honestly' (trung thực).", words: [ {w:"honestly", pos:"adv", ipa:"ˈɑnɪstli"} ] }
  ]},
  374: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + tính từ 'successful' + danh từ 'training' (bổ nghĩa) + danh từ chính 'program'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"successful", pos:"adj", ipa:"səkˈsɛsfəl"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"program", pos:"n", ipa:"ˈproʊɡræm"} ] }
  ]},
  375: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'team'.", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"team", pos:"n", ipa:"tim"} ] },
    { role: "V", note: "Động từ (verb) - 'celebrated', quá khứ đơn của 'celebrate' (ăn mừng, chúc mừng).", words: [ {w:"celebrated", pos:"v", ipa:"ˈsɛləˌbreɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'successful' + danh từ 'product' (bổ nghĩa) + danh từ chính 'launch' (sự ra mắt).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"successful", pos:"adj", ipa:"səkˈsɛsfəl"}, {w:"product", pos:"n", ipa:"ˈprɑdʌkt"}, {w:"launch", pos:"n", ipa:"lɔntʃ"} ] }
  ]},
  376: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ 'office' (bổ nghĩa) + danh từ chính 'atmosphere' (bầu không khí).", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"atmosphere", pos:"n", ipa:"ˈætməsˌfɪr"} ] },
    { role: "V", note: "Động từ nối (linking verb) - 'feels' (tạo cảm giác), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"feels", pos:"v", ipa:"filz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ so sánh hơn 'friendlier' (thân thiện hơn), 'much' nhấn mạnh.", words: [ {w:"much", pos:"adv", ipa:"mʌtʃ"}, {w:"friendlier", pos:"adj", ipa:"ˈfrɛndliər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now'.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  377: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', quá khứ đơn của 'review'.", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjud"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'customer' (bổ nghĩa) + danh từ chính 'contract'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"contract", pos:"n", ipa:"ˈkɑntrækt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + 'the meeting'.", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] }
  ]},
  378: { parts: [
    { role: "X", note: "Khác - từ lịch sự 'Please' (vui lòng), mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'update' ở dạng nguyên mẫu, câu mệnh lệnh (imperative).", words: [ {w:"update", pos:"v", ipa:"ʌpˈdeɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'attendance' (bổ nghĩa) + danh từ chính 'record' (bảng điểm danh).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"attendance", pos:"n", ipa:"əˈtɛndəns"}, {w:"record", pos:"n", ipa:"ˈrɛkərd"} ] },
    { role: "A", note: "Trạng ngữ chỉ thời gian (adverbial of time) - giới từ 'before' + V-ing 'leaving' (trước khi ra về).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"leaving", pos:"v", ipa:"ˈlivɪŋ"} ] }
  ]},
  379: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are'; 'are + preparing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'preparing' (V-ing) của 'prepare'.", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (thêm một) + danh từ chính 'report'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'for' + tính từ 'senior' (cấp cao) + danh từ 'managers'.", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"senior", pos:"adj", ipa:"ˈsinjər"}, {w:"managers", pos:"n", ipa:"ˈmænɪdʒərz"} ] }
  ]},
  380: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'presentation'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ so sánh hơn 'earlier' + 'than expected' (sớm hơn dự kiến; 'expected' là quá khứ phân từ, mệnh đề rút gọn).", words: [ {w:"earlier", pos:"adv", ipa:"ˈɝliər"}, {w:"than", pos:"conj", ipa:"ðæn"}, {w:"expected", pos:"v", ipa:"ɪkˈspɛktɪd"} ] }
  ]},
  381: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'has' (trợ động từ) + quá khứ phân từ 'improved', thì hiện tại hoàn thành.", words: [ {w:"has", pos:"aux", ipa:"hæz"}, {w:"improved", pos:"v", ipa:"ɪmˈpruvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'his' + danh từ 'communication' (bổ nghĩa) + danh từ chính 'skills' (kỹ năng giao tiếp).", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"communication", pos:"n", ipa:"kəˌmjunəˈkeɪʃən"}, {w:"skills", pos:"n", ipa:"skɪlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'recently' (gần đây), hay đi với hiện tại hoàn thành.", words: [ {w:"recently", pos:"adv", ipa:"ˈrisəntli"} ] }
  ]},
  382: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'requested', quá khứ đơn của 'request' (yêu cầu).", words: [ {w:"requested", pos:"v", ipa:"rɪˈkwɛstɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'detailed' (chi tiết) + danh từ 'progress' (bổ nghĩa) + danh từ chính 'summary'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"detailed", pos:"adj", ipa:"dɪˈteɪld"}, {w:"progress", pos:"n", ipa:"ˈprɑɡrɛs"}, {w:"summary", pos:"n", ipa:"ˈsʌməri"} ] }
  ]},
  383: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'confirmed', quá khứ đơn của 'confirm' (xác nhận).", words: [ {w:"confirmed", pos:"v", ipa:"kənˈfɝmd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' + danh từ chính 'delivery' (việc giao hàng).", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"delivery", pos:"n", ipa:"dɪˈlɪvəri"} ] },
    { role: "A", note: "Trạng ngữ chỉ phương tiện (adverbial) - cụm giới từ 'by' + danh từ 'email' (qua email).", words: [ {w:"by", pos:"prep", ipa:"baɪ"}, {w:"email", pos:"n", ipa:"ˈiˌmeɪl"} ] }
  ]},
  384: { parts: [
    { role: "V", note: "Trợ động từ khuyết thiếu (modal) - 'Can' đảo lên đầu câu hỏi, dùng để đề nghị/nhờ vả lịch sự.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'review' ở dạng nguyên mẫu sau trợ động từ khuyết thiếu.", words: [ {w:"review", pos:"v", ipa:"rɪˈvju"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định 'these' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'notes'.", words: [ {w:"these", pos:"det", ipa:"ðiz"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"notes", pos:"n", ipa:"noʊts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'carefully'.", words: [ {w:"carefully", pos:"adv", ipa:"ˈkɛrfəli"} ] }
  ]},
  385: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'team'.", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"team", pos:"n", ipa:"tim"} ] },
    { role: "V", note: "Động từ (verb) - 'achieved', quá khứ đơn của 'achieve' (đạt được).", words: [ {w:"achieved", pos:"v", ipa:"əˈtʃivd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'all' + tính từ 'quarterly' (hằng quý) + danh từ chính 'goals'.", words: [ {w:"all", pos:"det", ipa:"ɔl"}, {w:"quarterly", pos:"adj", ipa:"ˈkwɔrtərli"}, {w:"goals", pos:"n", ipa:"ɡoʊlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'successfully'.", words: [ {w:"successfully", pos:"adv", ipa:"səkˈsɛsfəli"} ] }
  ]},
  386: { parts: [
    { role: "X", note: "Khác - từ lịch sự 'Please' (vui lòng), mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'back up' (sao lưu) ở dạng nguyên mẫu, câu mệnh lệnh; 'up' là tiểu từ.", words: [ {w:"back", pos:"v", ipa:"bæk"}, {w:"up", pos:"adv", ipa:"ʌp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'files'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"files", pos:"n", ipa:"faɪlz"} ] },
    { role: "A", note: "Trạng ngữ chỉ thời gian (adverbial of time) - giới từ 'before' + V-ing 'updating' (trước khi cập nhật).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"updating", pos:"v", ipa:"ʌpˈdeɪtɪŋ"} ] }
  ]},
  387: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'received', quá khứ đơn của 'receive'.", words: [ {w:"received", pos:"v", ipa:"rɪˈsivd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ 'project' (bổ nghĩa) + danh từ chính 'assignment'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"}, {w:"assignment", pos:"n", ipa:"əˈsaɪnmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + 'morning'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"morning", pos:"n", ipa:"ˈmɔrnɪŋ"} ] }
  ]},
  388: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is'; 'is + preparing' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'preparing' (V-ing) của 'prepare'.", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'office'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "A", note: "Trạng ngữ chỉ mục đích (adverbial of purpose) - cụm giới từ 'for' + tính từ 'important' + danh từ 'visitors'.", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"important", pos:"adj", ipa:"ɪmˈpɔrtənt"}, {w:"visitors", pos:"n", ipa:"ˈvɪzətərz"} ] }
  ]},
  389: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'repaired', quá khứ đơn của 'repair' (sửa chữa).", words: [ {w:"repaired", pos:"v", ipa:"rɪˈpɛrd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'office' (bổ nghĩa) + danh từ chính 'printer'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' + danh từ 'lunchtime' (giờ nghỉ trưa).", words: [ {w:"during", pos:"prep", ipa:"ˈdʊrɪŋ"}, {w:"lunchtime", pos:"n", ipa:"ˈlʌntʃˌtaɪm"} ] }
  ]},
  390: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn; need to V = cần làm gì.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm to-infinitive 'to improve' + 'our reporting process' (quy trình báo cáo).", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"improve", pos:"v", ipa:"ɪmˈpruv"}, {w:"our", pos:"det", ipa:"aʊr"}, {w:"reporting", pos:"n", ipa:"rɪˈpɔrtɪŋ"}, {w:"process", pos:"n", ipa:"ˈprɑsɛs"} ] }
  ]},
  391: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'meeting'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] },
    { role: "V", note: "Động từ (verb) - 'focused', quá khứ đơn của 'focus' + giới từ 'on' (focus on sth = tập trung vào).", words: [ {w:"focused", pos:"v", ipa:"ˈfoʊkəst"}, {w:"on", pos:"prep", ipa:"ɑn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'customer' (bổ nghĩa) + danh từ chính 'satisfaction' (sự hài lòng).", words: [ {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"satisfaction", pos:"n", ipa:"ˌsætɪsˈfækʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  392: { parts: [
    { role: "V", note: "Trợ động từ khuyết thiếu (modal) - 'Could' đảo lên đầu câu hỏi, dùng để đề nghị/nhờ vả lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'explain' ở dạng nguyên mẫu sau trợ động từ khuyết thiếu.", words: [ {w:"explain", pos:"v", ipa:"ɪkˈspleɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'final' (cuối cùng) + danh từ chính 'decision'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"final", pos:"adj", ipa:"ˈfaɪnəl"}, {w:"decision", pos:"n", ipa:"dɪˈsɪʒən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'clearly' (rõ ràng).", words: [ {w:"clearly", pos:"adv", ipa:"ˈklɪrli"} ] }
  ]},
  393: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'project'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'without' + danh từ 'delays' (không bị chậm trễ).", words: [ {w:"without", pos:"prep", ipa:"wɪˈðaʊt"}, {w:"delays", pos:"n", ipa:"dɪˈleɪz"} ] }
  ]},
  394: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'interviewer'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"interviewer", pos:"n", ipa:"ˈɪntərˌvjuər"} ] },
    { role: "V", note: "Động từ (verb) - 'welcomed', quá khứ đơn của 'welcome'.", words: [ {w:"welcomed", pos:"v", ipa:"ˈwɛlkəmd"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ tân ngữ 'me'.", words: [ {w:"me", pos:"pron", ipa:"mi"} ] },
    { role: "A", note: "Trạng ngữ chỉ cách thức (adverbial of manner) - cụm giới từ 'with' + 'a smile' (bằng một nụ cười).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"a", pos:"det", ipa:"ə"}, {w:"smile", pos:"n", ipa:"smaɪl"} ] }
  ]},
  395: { parts: [
    { role: "X", note: "Khác - từ lịch sự 'Please' (vui lòng), mở đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'prepare' ở dạng nguyên mẫu, câu mệnh lệnh (imperative).", words: [ {w:"prepare", pos:"v", ipa:"prɪˈpɛr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'presentation'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời hạn, 'before' + 'tomorrow morning' (sáng mai).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"tomorrow", pos:"n", ipa:"təˈmɑroʊ"}, {w:"morning", pos:"n", ipa:"ˈmɔrnɪŋ"} ] }
  ]},
  396: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'additional' (thêm) + danh từ không đếm được 'information'.", words: [ {w:"additional", pos:"adj", ipa:"əˈdɪʃənəl"}, {w:"information", pos:"n", ipa:"ˌɪnfərˈmeɪʃən"} ] },
    { role: "A", note: "Trạng ngữ chỉ thời gian (adverbial of time) - giới từ 'before' + V-ing 'responding' (trước khi phản hồi).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"responding", pos:"v", ipa:"rɪˈspɑndɪŋ"} ] }
  ]},
  397: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'finished', quá khứ đơn của 'finish'.; finish + V-ing = làm xong việc gì.", words: [ {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm V-ing 'reviewing' + 'all customer requests' (mọi yêu cầu của khách hàng).", words: [ {w:"reviewing", pos:"v", ipa:"rɪˈvjuɪŋ"}, {w:"all", pos:"det", ipa:"ɔl"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"requests", pos:"n", ipa:"rɪˈkwɛsts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday'.", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  398: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'attended', quá khứ đơn của 'attend'.", words: [ {w:"attended", pos:"v", ipa:"əˈtɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'an' + tính từ 'online' (trực tuyến) + danh từ chính 'meeting'.", words: [ {w:"an", pos:"det", ipa:"ən"}, {w:"online", pos:"adj", ipa:"ˌɑnˈlaɪn"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] },
    { role: "A", note: "Trạng ngữ chỉ nơi chốn (adverbial of place) - cụm giới từ 'from' + danh từ 'home' (từ nhà).", words: [ {w:"from", pos:"prep", ipa:"frəm"}, {w:"home", pos:"n", ipa:"hoʊm"} ] }
  ]},
  399: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are'; 'are + discussing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'discussing' (V-ing) của 'discuss'.", words: [ {w:"discussing", pos:"v", ipa:"dɪˈskʌsɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'next' + sở hữu cách 'year's' (của năm tới) + danh từ 'business' (bổ nghĩa) + danh từ chính 'goals'.", words: [ {w:"next", pos:"det", ipa:"nɛkst"}, {w:"year's", pos:"n", ipa:"jɪrz"}, {w:"business", pos:"n", ipa:"ˈbɪznəs"}, {w:"goals", pos:"n", ipa:"ɡoʊlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  400: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'supervisor'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"supervisor", pos:"n", ipa:"ˈsupərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'recommended', quá khứ đơn của 'recommend' (đề xuất).", words: [ {w:"recommended", pos:"v", ipa:"ˌrɛkəˈmɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'different' + danh động từ 'working' (bổ nghĩa) + danh từ chính 'method' (cách làm việc).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"different", pos:"adj", ipa:"ˈdɪfrənt"}, {w:"working", pos:"n", ipa:"ˈwɝkɪŋ"}, {w:"method", pos:"n", ipa:"ˈmɛθəd"} ] }
  ]},
  401: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - 'became', quá khứ của 'become' (trở nên), động từ nối với tính từ.", words: [ {w:"became", pos:"v", ipa:"bɪˈkeɪm"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ so sánh hơn 'quieter' (quiet + -er = yên tĩnh hơn).", words: [ {w:"quieter", pos:"adj", ipa:"ˈkwaɪətər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + 'the' + danh từ 'meeting'.", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  402: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ khiếm khuyết 'Can' đứng đầu câu hỏi Yes/No (đề nghị, xin phép).", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'we'.", words: [ {w:"we", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'schedule' (lên lịch) sau 'can'.", words: [ {w:"schedule", pos:"v", ipa:"ˈskɛdʒuːl"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (một ... khác) + danh từ chính 'discussion'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"discussion", pos:"n", ipa:"dɪˈskʌʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian 'next week' (tuần tới).", words: [ {w:"next", pos:"det", ipa:"nɛkst"}, {w:"week", pos:"n", ipa:"wiːk"} ] }
  ]},
  403: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'finished', quá khứ đơn của 'finish'; finish + V-ing = làm xong việc gì.", words: [ {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh động từ (gerund phrase), 'organizing' + cụm danh từ 'the office storage area' (khu vực lưu trữ của văn phòng; 'office', 'storage' bổ nghĩa cho 'area').", words: [ {w:"organizing", pos:"v", ipa:"ˈɔrɡəˌnaɪzɪŋ"}, {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"storage", pos:"n", ipa:"ˈstɔrɪdʒ"}, {w:"area", pos:"n", ipa:"ˈɛriə"} ] }
  ]},
  404: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'Our' + danh từ chính 'receptionist' (lễ tân).", words: [ {w:"Our", pos:"det", ipa:"ˈaʊər"}, {w:"receptionist", pos:"n", ipa:"rɪˈsɛpʃənɪst"} ] },
    { role: "V", note: "Động từ (verb) - 'welcomed', quá khứ đơn của 'welcome' (chào đón).", words: [ {w:"welcomed", pos:"v", ipa:"ˈwɛlkəmd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'interview' (bổ nghĩa) + danh từ chính số nhiều 'candidates' (ứng viên phỏng vấn).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"}, {w:"candidates", pos:"n", ipa:"ˈkændəˌdeɪts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'warmly' (nồng nhiệt).", words: [ {w:"warmly", pos:"adv", ipa:"ˈwɔrmli"} ] }
  ]},
  405: { parts: [
    { role: "X", note: "Khác - 'Please' làm lời yêu cầu lịch sự hơn, đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'send', động từ nguyên mẫu trong câu mệnh lệnh (ẩn chủ ngữ 'you').", words: [ {w:"send", pos:"v", ipa:"sɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + phân từ 'updated' (đã cập nhật, dùng như tính từ) + 'customer' + danh từ chính 'list'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"updated", pos:"adj", ipa:"ʌpˈdeɪtɪd"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"list", pos:"n", ipa:"lɪst"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  406: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot', quá khứ của 'forget'; forget + to V = quên làm việc gì.", words: [ {w:"forgot", pos:"v", ipa:"fərˈɡɑt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm động từ nguyên mẫu có 'to' (to-infinitive): 'to reply to one email' (reply to sth = trả lời cái gì; 'to' thứ hai là giới từ).", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"reply", pos:"v", ipa:"rɪˈplaɪ"}, {w:"to", pos:"prep", ipa:"tə"}, {w:"one", pos:"det", ipa:"wʌn"}, {w:"email", pos:"n", ipa:"ˈiːˌmeɪl"} ] }
  ]},
  407: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; 'is + checking' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - hiện tại phân từ 'checking' (đang kiểm tra).", words: [ {w:"checking", pos:"v", ipa:"ˈtʃɛkɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' (mỗi, mọi) + danh từ số ít 'document'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"document", pos:"n", ipa:"ˈdɑkjəmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh từ 'submission' (việc nộp).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"submission", pos:"n", ipa:"səbˈmɪʃən"} ] }
  ]},
  408: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ đơn của 'answer' (answer the phone = nghe máy).", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'phone'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"phone", pos:"n", ipa:"foʊn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' (trong suốt) + 'the meeting'.", words: [ {w:"during", pos:"prep", ipa:"ˈdʊrɪŋ"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  409: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại hoàn thành 'have + completed' (đã hoàn thành).", words: [ {w:"have", pos:"aux", ipa:"hæv"}, {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'this month's' (sở hữu cách: của tháng này) + 'training' + danh từ chính 'program'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"month's", pos:"n", ipa:"mʌnθs"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"program", pos:"n", ipa:"ˈproʊɡræm"} ] }
  ]},
  410: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'desk'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"desk", pos:"n", ipa:"dɛsk"} ] },
    { role: "V", note: "Động từ (verb) - động từ nối 'looks' (trông có vẻ), thêm -s vì chủ ngữ số ít.", words: [ {w:"looks", pos:"v", ipa:"lʊks"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ so sánh hơn, 'much' nhấn mạnh + 'better' (so sánh hơn của 'good').", words: [ {w:"much", pos:"adv", ipa:"mʌtʃ"}, {w:"better", pos:"adj", ipa:"ˈbɛtər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + danh động từ 'cleaning' (sau khi dọn).", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"cleaning", pos:"v", ipa:"ˈkliːnɪŋ"} ] }
  ]},
  411: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'requested', quá khứ đơn của 'request' (yêu cầu).", words: [ {w:"requested", pos:"v", ipa:"rɪˈkwɛstɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + 'product' (bổ nghĩa) + danh từ chính 'demonstration' (buổi trình diễn, giới thiệu).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"product", pos:"n", ipa:"ˈprɑdʌkt"}, {w:"demonstration", pos:"n", ipa:"ˌdɛmənˈstreɪʃən"} ] }
  ]},
  412: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Can' đứng đầu câu hỏi, dùng để xin phép.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'leave' (rời đi, về).", words: [ {w:"leave", pos:"v", ipa:"liːv"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - mệnh đề thời gian, liên từ 'after' + 'this presentation finishes'; mệnh đề thời gian dùng hiện tại đơn để nói tương lai.", words: [ {w:"after", pos:"conj", ipa:"ˈæftər"}, {w:"this", pos:"det", ipa:"ðɪs"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"}, {w:"finishes", pos:"v", ipa:"ˈfɪnɪʃɪz"} ] }
  ]},
  413: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'discussion'.", words: [ {w:"Our", pos:"det", ipa:"ˈaʊər"}, {w:"discussion", pos:"n", ipa:"dɪˈskʌʃən"} ] },
    { role: "V", note: "Động từ (verb) - 'helped', quá khứ đơn của 'help'; help + V nguyên mẫu (không 'to').", words: [ {w:"helped", pos:"v", ipa:"hɛlpt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm động từ nguyên mẫu 'improve' + cụm danh từ 'team communication' (giao tiếp trong nhóm).", words: [ {w:"improve", pos:"v", ipa:"ɪmˈpruv"}, {w:"team", pos:"n", ipa:"tiːm"}, {w:"communication", pos:"n", ipa:"kəˌmjunəˈkeɪʃən"} ] }
  ]},
  414: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'print', động từ nguyên mẫu trong câu mệnh lệnh.", words: [ {w:"print", pos:"v", ipa:"prɪnt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'enough' (đủ) + danh từ số nhiều 'copies' (bản sao).", words: [ {w:"enough", pos:"det", ipa:"ɪˈnʌf"}, {w:"copies", pos:"n", ipa:"ˈkɑpiz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích/đối tượng, 'for' + 'every' + danh từ số ít 'participant' (người tham dự).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"participant", pos:"n", ipa:"pɑrˈtɪsəpənt"} ] }
  ]},
  415: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', quá khứ đơn của 'update' (cập nhật).", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' (của hôm nay) + danh từ chính 'schedule'.", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh từ 'breakfast'.", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"breakfast", pos:"n", ipa:"ˈbrɛkfəst"} ] }
  ]},
  416: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is'; 'is + preparing' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - hiện tại phân từ 'preparing' (đang chuẩn bị).", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'a' + danh từ chính 'report'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + sở hữu cách 'tomorrow's' + danh từ 'meeting'.", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  417: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', quá khứ đơn của 'review' (xem xét lại).", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjuːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'application' (đơn, hồ sơ).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"application", pos:"n", ipa:"ˌæpləˈkeɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh động từ 'approving' + tân ngữ 'it' (trước khi phê duyệt nó).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"approving", pos:"v", ipa:"əˈpruvɪŋ"}, {w:"it", pos:"pron", ipa:"ɪt"} ] }
  ]},
  418: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are'; 'are + collecting' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - hiện tại phân từ 'collecting' (đang thu thập).", words: [ {w:"collecting", pos:"v", ipa:"kəˈlɛktɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'monthly' (hằng tháng) + danh từ số nhiều 'reports'.", words: [ {w:"monthly", pos:"adj", ipa:"ˈmʌnθli"}, {w:"reports", pos:"n", ipa:"rɪˈpɔrts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nguồn, 'from' + 'every' + danh từ 'department' (phòng ban).", words: [ {w:"from", pos:"prep", ipa:"frəm"}, {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"department", pos:"n", ipa:"dɪˈpɑrtmənt"} ] }
  ]},
  419: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'thanked', quá khứ đơn của 'thank'.", words: [ {w:"thanked", pos:"v", ipa:"θæŋkt"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ tân ngữ 'me'.", words: [ {w:"me", pos:"pron", ipa:"mi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ lý do, 'for' + 'my support' (thank sb for sth).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"my", pos:"det", ipa:"maɪ"}, {w:"support", pos:"n", ipa:"səˈpɔrt"} ] }
  ]},
  420: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + 'office' (bổ nghĩa) + danh từ chính 'computer'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"computer", pos:"n", ipa:"kəmˈpjuːtər"} ] },
    { role: "V", note: "Động từ (verb) - 'restarted', quá khứ đơn của 'restart' (khởi động lại), nội động từ.", words: [ {w:"restarted", pos:"v", ipa:"riˈstɑrtɪd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ cách thức, 'without' (không có) + 'any' + danh từ 'warning' (cảnh báo).", words: [ {w:"without", pos:"prep", ipa:"wɪˈðaʊt"}, {w:"any", pos:"det", ipa:"ˈɛni"}, {w:"warning", pos:"n", ipa:"ˈwɔrnɪŋ"} ] }
  ]},
  421: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Could' đứng đầu câu hỏi, lời nhờ vả lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'check'.", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'meeting' (bổ nghĩa) + danh từ chính 'invitation' (thư mời họp).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"invitation", pos:"n", ipa:"ˌɪnvəˈteɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'again' (lại, lần nữa).", words: [ {w:"again", pos:"adv", ipa:"əˈɡɛn"} ] }
  ]},
  422: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'keep', động từ nguyên mẫu trong câu mệnh lệnh; keep + O + adj = giữ cái gì ở trạng thái nào.", words: [ {w:"keep", pos:"v", ipa:"kiːp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'shared' (dùng chung, phân từ làm tính từ) + danh từ chính 'workspace'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"shared", pos:"adj", ipa:"ʃɛrd"}, {w:"workspace", pos:"n", ipa:"ˈwɝkˌspeɪs"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'clean', bổ ngữ cho tân ngữ (object complement).", words: [ {w:"clean", pos:"adj", ipa:"kliːn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ tần suất 'always' (luôn luôn), ở đây đặt cuối câu.", words: [ {w:"always", pos:"adv", ipa:"ˈɔlweɪz"} ] }
  ]},
  423: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + 'customer' (bổ nghĩa) + danh từ chính 'follow-up' (việc liên hệ lại, theo dõi tiếp).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"follow-up", pos:"n", ipa:"ˈfɑloʊ ʌp"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  424: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'suggested', quá khứ đơn của 'suggest'; suggest + V-ing = đề nghị làm gì.", words: [ {w:"suggested", pos:"v", ipa:"səˈdʒɛstɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh động từ, 'changing' + cụm danh từ 'the meeting location' (địa điểm họp).", words: [ {w:"changing", pos:"v", ipa:"ˈtʃeɪndʒɪŋ"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"location", pos:"n", ipa:"loʊˈkeɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'tomorrow'.", words: [ {w:"tomorrow", pos:"adv", ipa:"təˈmɑroʊ"} ] }
  ]},
  425: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'prepared', quá khứ đơn của 'prepare'.", words: [ {w:"prepared", pos:"v", ipa:"prɪˈpɛrd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ số nhiều 'documents'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"documents", pos:"n", ipa:"ˈdɑkjəmənts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + 'customer approval' (sự phê duyệt của khách hàng).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"approval", pos:"n", ipa:"əˈpruvəl"} ] }
  ]},
  426: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are'; 'are + reviewing' là thì hiện tại tiếp diễn diễn tả kế hoạch đã định.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - hiện tại phân từ 'reviewing' (xem xét, đánh giá).", words: [ {w:"reviewing", pos:"v", ipa:"rɪˈvjuɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'employee' (bổ nghĩa) + danh từ chính 'performance' (kết quả làm việc của nhân viên).", words: [ {w:"employee", pos:"n", ipa:"ɛmˈplɔɪi"}, {w:"performance", pos:"n", ipa:"pərˈfɔrməns"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + 'afternoon' (chiều nay).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"afternoon", pos:"n", ipa:"ˌæftərˈnuːn"} ] }
  ]},
  427: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker' (đồng nghiệp).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', quá khứ đơn của 'solve' (giải quyết).", words: [ {w:"solved", pos:"v", ipa:"sɑlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'issue' (vấn đề).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"issue", pos:"n", ipa:"ˈɪʃu"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ cách thức 'independently' (một cách độc lập).", words: [ {w:"independently", pos:"adv", ipa:"ˌɪndɪˈpɛndəntli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday'.", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  428: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'appreciated', quá khứ đơn của 'appreciate' (đánh giá cao, trân trọng).", words: [ {w:"appreciated", pos:"v", ipa:"əˈpriʃiˌeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + tính từ 'careful' (cẩn thận, chu đáo) + danh từ chính 'preparation'.", words: [ {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"careful", pos:"adj", ipa:"ˈkɛrfəl"}, {w:"preparation", pos:"n", ipa:"ˌprɛpəˈreɪʃən"} ] }
  ]},
  429: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Can' đứng đầu câu hỏi, lời nhờ vả.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'send'; send sb sth = gửi cho ai cái gì.", words: [ {w:"send", pos:"v", ipa:"sɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - tân ngữ gián tiếp (indirect object), đại từ 'me' (người nhận).", words: [ {w:"me", pos:"pron", ipa:"mi"} ] },
    { role: "O", note: "Tân ngữ (object) - tân ngữ trực tiếp (direct object), cụm danh từ 'the' + 'updated' (đã cập nhật) + danh từ chính 'presentation'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"updated", pos:"adj", ipa:"ʌpˈdeɪtɪd"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"} ] }
  ]},
  430: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'complete', động từ nguyên mẫu trong câu mệnh lệnh.", words: [ {w:"complete", pos:"v", ipa:"kəmˈpliːt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ số nhiều 'assignments' (nhiệm vụ được giao).", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"assignments", pos:"n", ipa:"əˈsaɪnmənts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh động từ 'leaving' (trước khi về).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"leaving", pos:"v", ipa:"ˈliːvɪŋ"} ] }
  ]},
  431: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'received', quá khứ đơn của 'receive' (nhận được).", words: [ {w:"received", pos:"v", ipa:"rɪˈsiːvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'positive' (tích cực) + danh từ số nhiều 'comments'.", words: [ {w:"positive", pos:"adj", ipa:"ˈpɑzətɪv"}, {w:"comments", pos:"n", ipa:"ˈkɑmɛnts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nguồn, 'from' + 'the customer'.", words: [ {w:"from", pos:"prep", ipa:"frəm"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] }
  ]},
  432: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is'; 'is + updating' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - hiện tại phân từ 'updating' (đang cập nhật).", words: [ {w:"updating", pos:"v", ipa:"ʌpˈdeɪtɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'visitor registration' (bổ nghĩa) + danh từ chính 'records' (hồ sơ đăng ký khách).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"visitor", pos:"n", ipa:"ˈvɪzətər"}, {w:"registration", pos:"n", ipa:"ˌrɛdʒəˈstreɪʃən"}, {w:"records", pos:"n", ipa:"ˈrɛkərdz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now'.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  433: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'invited', quá khứ đơn của 'invite'; invite sb to sth = mời ai tới đâu.", words: [ {w:"invited", pos:"v", ipa:"ɪnˈvaɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + danh từ chính 'team'.", words: [ {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"team", pos:"n", ipa:"tiːm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ hướng, 'to' + 'the' + danh từ 'workshop' (buổi hội thảo, tập huấn).", words: [ {w:"to", pos:"prep", ipa:"tə"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"workshop", pos:"n", ipa:"ˈwɝkˌʃɑp"} ] }
  ]},
  434: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', quá khứ đơn của 'solve'.", words: [ {w:"solved", pos:"v", ipa:"sɑlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'several' (vài, một số) + 'customer' (bổ nghĩa) + danh từ số nhiều 'concerns' (mối lo ngại, thắc mắc).", words: [ {w:"several", pos:"det", ipa:"ˈsɛvərəl"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"concerns", pos:"n", ipa:"kənˈsɝnz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ cách thức 'together' (cùng nhau).", words: [ {w:"together", pos:"adv", ipa:"təˈɡɛðər"} ] }
  ]},
  435: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'supervisor' (người giám sát, trưởng nhóm).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"supervisor", pos:"n", ipa:"ˈsuːpərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'praised', quá khứ đơn của 'praise' (khen ngợi).", words: [ {w:"praised", pos:"v", ipa:"preɪzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + tính từ 'careful' + 'planning' (bổ nghĩa) + danh từ chính 'skills' (kỹ năng lập kế hoạch).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"careful", pos:"adj", ipa:"ˈkɛrfəl"}, {w:"planning", pos:"n", ipa:"ˈplænɪŋ"}, {w:"skills", pos:"n", ipa:"skɪlz"} ] }
  ]},
  436: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - động từ nối 'looked' (trông có vẻ), quá khứ đơn của 'look'.", words: [ {w:"looked", pos:"v", ipa:"lʊkt"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ so sánh hơn 'much more organized' (ngăn nắp hơn nhiều); 'much' nhấn mạnh, 'more' + tính từ dài.", words: [ {w:"much", pos:"adv", ipa:"mʌtʃ"}, {w:"more", pos:"adv", ipa:"mɔr"}, {w:"organized", pos:"adj", ipa:"ˈɔrɡəˌnaɪzd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  437: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Could' đứng đầu câu hỏi, lời nhờ lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'explain' (giải thích).", words: [ {w:"explain", pos:"v", ipa:"ɪkˈspleɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'suggestion' (đề xuất).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"suggestion", pos:"n", ipa:"səɡˈdʒɛstʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ cách thức 'in detail' (một cách chi tiết).", words: [ {w:"in", pos:"prep", ipa:"ɪn"}, {w:"detail", pos:"n", ipa:"dɪˈteɪl"} ] }
  ]},
  438: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'prepare', động từ nguyên mẫu trong câu mệnh lệnh.", words: [ {w:"prepare", pos:"v", ipa:"prɪˈpɛr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ số nhiều 'documents'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"documents", pos:"n", ipa:"ˈdɑkjəmənts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + 'the' + danh từ 'interview'.", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"the", pos:"det", ipa:"ði"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"} ] }
  ]},
  439: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', quá khứ đơn của 'update'.", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'customer' (bổ nghĩa) + danh từ chính 'database' (cơ sở dữ liệu).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"database", pos:"n", ipa:"ˈdeɪtəˌbeɪs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian 'yesterday afternoon' (chiều hôm qua).", words: [ {w:"yesterday", pos:"n", ipa:"ˈjɛstərdeɪ"}, {w:"afternoon", pos:"n", ipa:"ˌæftərˈnuːn"} ] }
  ]},
  440: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ đơn của 'answer'.", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + 'phone' (bổ nghĩa) + danh từ chính 'call' (cuộc gọi).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"phone", pos:"n", ipa:"foʊn"}, {w:"call", pos:"n", ipa:"kɔl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ cách thức 'professionally' (một cách chuyên nghiệp).", words: [ {w:"professionally", pos:"adv", ipa:"prəˈfɛʃənəli"} ] }
  ]},
  441: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'equipment' (bổ nghĩa) + danh từ chính 'inspection' (việc kiểm tra thiết bị).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"equipment", pos:"n", ipa:"ɪˈkwɪpmənt"}, {w:"inspection", pos:"n", ipa:"ɪnˈspɛkʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian 'this morning' (sáng nay).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"morning", pos:"n", ipa:"ˈmɔrnɪŋ"} ] }
  ]},
  442: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are'; 'are + planning' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - hiện tại phân từ 'planning' (đang lên kế hoạch).", words: [ {w:"planning", pos:"v", ipa:"ˈplænɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + 'employee training' (bổ nghĩa) + danh từ chính 'workshop' (buổi đào tạo nhân viên).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"employee", pos:"n", ipa:"ɛmˈplɔɪi"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"workshop", pos:"n", ipa:"ˈwɝkˌʃɑp"} ] }
  ]},
  443: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'encouraged', quá khứ đơn của 'encourage'; encourage sb to V = khuyến khích ai làm gì.", words: [ {w:"encouraged", pos:"v", ipa:"ɪnˈkɝɪdʒd"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everyone' (mọi người).", words: [ {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] },
    { role: "X", note: "Khác - cụm động từ nguyên mẫu có 'to' (to-infinitive) bổ sung cho tân ngữ: 'to share feedback' (chia sẻ phản hồi).", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"share", pos:"v", ipa:"ʃɛr"}, {w:"feedback", pos:"n", ipa:"ˈfiːdˌbæk"} ] }
  ]},
  444: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'meeting'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] },
    { role: "V", note: "Động từ (verb) - 'ended', quá khứ đơn của 'end' (kết thúc), nội động từ.", words: [ {w:"ended", pos:"v", ipa:"ˈɛndɪd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + tính từ 'clear' + 'action' (bổ nghĩa) + danh từ chính 'plans' (kế hoạch hành động rõ ràng).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"clear", pos:"adj", ipa:"klɪr"}, {w:"action", pos:"n", ipa:"ˈækʃən"}, {w:"plans", pos:"n", ipa:"plænz"} ] }
  ]},
  445: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Can' đứng đầu câu hỏi, lời nhờ vả.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'reserve' (đặt trước).", words: [ {w:"reserve", pos:"v", ipa:"rɪˈzɝv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ so sánh hơn 'larger' + 'conference' (bổ nghĩa) + danh từ chính 'room' (phòng họp lớn hơn).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"larger", pos:"adj", ipa:"ˈlɑrdʒər"}, {w:"conference", pos:"n", ipa:"ˈkɑnfərəns"}, {w:"room", pos:"n", ipa:"ruːm"} ] }
  ]},
  446: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'confirm', động từ nguyên mẫu trong câu mệnh lệnh (xác nhận).", words: [ {w:"confirm", pos:"v", ipa:"kənˈfɝm"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'interview' (bổ nghĩa) + danh từ chính 'schedule'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ phương tiện, 'by' + danh từ 'email' (qua email).", words: [ {w:"by", pos:"prep", ipa:"baɪ"}, {w:"email", pos:"n", ipa:"ˈiːˌmeɪl"} ] }
  ]},
  447: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'checked', quá khứ đơn của 'check'.", words: [ {w:"checked", pos:"v", ipa:"tʃɛkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'visitor' (khách).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"visitor", pos:"n", ipa:"ˈvɪzətər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh từ 'registration' (việc đăng ký).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"registration", pos:"n", ipa:"ˌrɛdʒəˈstreɪʃən"} ] }
  ]},
  448: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is'; 'is + discussing' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - hiện tại phân từ 'discussing' (đang thảo luận); discuss sth with sb.", words: [ {w:"discussing", pos:"v", ipa:"dɪˈskʌsɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'budget' (ngân sách).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"budget", pos:"n", ipa:"ˈbʌdʒɪt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + 'our manager' (với quản lý của chúng tôi).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] }
  ]},
  449: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'organized', quá khứ đơn của 'organize' (sắp xếp).", words: [ {w:"organized", pos:"v", ipa:"ˈɔrɡəˌnaɪzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'training' (bổ nghĩa) + danh từ số nhiều 'materials' (tài liệu đào tạo).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"materials", pos:"n", ipa:"məˈtɪriəlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ cách thức, 'by' + danh từ 'topic' (theo chủ đề).", words: [ {w:"by", pos:"prep", ipa:"baɪ"}, {w:"topic", pos:"n", ipa:"ˈtɑpɪk"} ] }
  ]},
  450: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are'; 'are + welcoming' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - hiện tại phân từ 'welcoming' (đang chào đón).", words: [ {w:"welcoming", pos:"v", ipa:"ˈwɛlkəmɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'new' + 'team' (bổ nghĩa) + danh từ số nhiều 'members' (thành viên mới của nhóm).", words: [ {w:"new", pos:"adj", ipa:"nuː"}, {w:"team", pos:"n", ipa:"tiːm"}, {w:"members", pos:"n", ipa:"ˈmɛmbərz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian 'this week' (tuần này).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"week", pos:"n", ipa:"wiːk"} ] }
  ]},
  451: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'noticed', quá khứ đơn của 'notice' (nhận ra).", words: [ {w:"noticed", pos:"v", ipa:"ˈnoʊtɪst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'mistake'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"mistake", pos:"n", ipa:"mɪˈsteɪk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'immediately' (ngay lập tức).", words: [ {w:"immediately", pos:"adv", ipa:"ɪˈmidiətli"} ] }
  ]},
  452: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + 'office' (bổ nghĩa) + danh từ chính 'internet'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"internet", pos:"n", ipa:"ˈɪntərˌnɛt"} ] },
    { role: "V", note: "Động từ (verb) - 'became', quá khứ của 'become' (trở nên).", words: [ {w:"became", pos:"v", ipa:"bɪˈkeɪm"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ so sánh hơn, 'more' + tính từ dài 'reliable' (ổn định, đáng tin cậy hơn).", words: [ {w:"more", pos:"adv", ipa:"mɔr"}, {w:"reliable", pos:"adj", ipa:"rɪˈlaɪəbəl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'recently' (gần đây).", words: [ {w:"recently", pos:"adv", ipa:"ˈrisəntli"} ] }
  ]},
  453: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'send', động từ nguyên mẫu trong câu mệnh lệnh.", words: [ {w:"send", pos:"v", ipa:"sɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + tính từ 'weekly' (hằng tuần) + danh từ chính 'update' (bản cập nhật).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"weekly", pos:"adj", ipa:"ˈwiːkli"}, {w:"update", pos:"n", ipa:"ʌpˈdeɪt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh từ riêng 'Friday'.", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"Friday", pos:"n", ipa:"ˈfraɪdeɪ"} ] }
  ]},
  454: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'remembered', quá khứ đơn của 'remember'; remember + to V = nhớ (phải) làm việc gì.", words: [ {w:"remembered", pos:"v", ipa:"rɪˈmɛmbərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm động từ nguyên mẫu có 'to': 'to save' + cụm danh từ 'every important file' (mọi tệp quan trọng).", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"save", pos:"v", ipa:"seɪv"}, {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"important", pos:"adj", ipa:"ɪmˈpɔrtənt"}, {w:"file", pos:"n", ipa:"faɪl"} ] }
  ]},
  455: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'customer registration' (bổ nghĩa) + danh từ chính 'process' (quy trình đăng ký khách hàng).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"registration", pos:"n", ipa:"ˌrɛdʒəˈstreɪʃən"}, {w:"process", pos:"n", ipa:"ˈprɑsɛs"} ] }
  ]},
  456: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', quá khứ đơn của 'review'.", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjuːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + 'interview' (bổ nghĩa) + danh từ chính 'schedule'.", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ cách thức 'carefully' (cẩn thận).", words: [ {w:"carefully", pos:"adv", ipa:"ˈkɛrfəli"} ] }
  ]},
  457: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'discussed', quá khứ đơn của 'discuss' (discuss sth, không cần giới từ).", words: [ {w:"discussed", pos:"v", ipa:"dɪˈskʌst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'future' + 'training' (bổ nghĩa) + danh từ số nhiều 'opportunities' (cơ hội đào tạo trong tương lai).", words: [ {w:"future", pos:"adj", ipa:"ˈfjuːtʃər"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"opportunities", pos:"n", ipa:"ˌɑpərˈtunətiz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ cách thức 'together'.", words: [ {w:"together", pos:"adv", ipa:"təˈɡɛðər"} ] }
  ]},
  458: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'supervisor'.", words: [ {w:"Our", pos:"det", ipa:"ˈaʊər"}, {w:"supervisor", pos:"n", ipa:"ˈsuːpərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'appreciated', quá khứ đơn của 'appreciate' (đánh giá cao).", words: [ {w:"appreciated", pos:"v", ipa:"əˈpriʃiˌeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'everyone's' (của mọi người) + tính từ 'positive' + danh từ chính 'attitude' (thái độ).", words: [ {w:"everyone's", pos:"pron", ipa:"ˈɛvriˌwʌnz"}, {w:"positive", pos:"adj", ipa:"ˈpɑzətɪv"}, {w:"attitude", pos:"n", ipa:"ˈætəˌtuːd"} ] }
  ]},
  459: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'accepted', quá khứ đơn của 'accept' (chấp nhận).", words: [ {w:"accepted", pos:"v", ipa:"ækˈsɛptɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + phân từ 'revised' (đã điều chỉnh, dùng như tính từ) + 'project' (bổ nghĩa) + danh từ chính 'schedule'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"revised", pos:"adj", ipa:"rɪˈvaɪzd"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] }
  ]},
  460: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'organize', động từ nguyên mẫu trong câu mệnh lệnh (sắp xếp).", words: [ {w:"organize", pos:"v", ipa:"ˈɔrɡəˌnaɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'all' (tất cả) + danh từ số nhiều 'files'.", words: [ {w:"all", pos:"det", ipa:"ɔl"}, {w:"files", pos:"n", ipa:"faɪlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + 'the' + danh từ 'inspection' (đợt kiểm tra).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"the", pos:"det", ipa:"ði"}, {w:"inspection", pos:"n", ipa:"ɪnˈspɛkʃən"} ] }
  ]},
  461: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'found', quá khứ của động từ bất quy tắc 'find' (tìm ra).", words: [ {w:"found", pos:"v", ipa:"faʊnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ chính 'solution' (giải pháp).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"solution", pos:"n", ipa:"səˈluːʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' + 'the' + danh từ 'discussion'.", words: [ {w:"during", pos:"prep", ipa:"ˈdʊrɪŋ"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"discussion", pos:"n", ipa:"dɪˈskʌʃən"} ] }
  ]},
  462: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is'; 'is + preparing' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - hiện tại phân từ 'preparing'.", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'name' (bổ nghĩa) + danh từ số nhiều 'badges' (bảng tên).", words: [ {w:"name", pos:"n", ipa:"neɪm"}, {w:"badges", pos:"n", ipa:"bædʒɪz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + sở hữu cách 'tomorrow's' + danh từ 'visitors' (khách của ngày mai).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"visitors", pos:"n", ipa:"ˈvɪzətərz"} ] }
  ]},
  463: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ đơn của 'answer'.", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + 'interview' (bổ nghĩa) + danh từ chính 'question'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"}, {w:"question", pos:"n", ipa:"ˈkwɛstʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ cách thức 'honestly' (trung thực).", words: [ {w:"honestly", pos:"adv", ipa:"ˈɑnɪstli"} ] }
  ]},
  464: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'office' (bổ nghĩa) + danh từ chính 'relocation' (việc chuyển địa điểm).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"relocation", pos:"n", ipa:"ˌriːloʊˈkeɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ cách thức 'successfully' (thành công).", words: [ {w:"successfully", pos:"adv", ipa:"səkˈsɛsfəli"} ] }
  ]},
  465: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'team'.", words: [ {w:"Our", pos:"det", ipa:"ˈaʊər"}, {w:"team", pos:"n", ipa:"tiːm"} ] },
    { role: "V", note: "Động từ (verb) - 'celebrated', quá khứ đơn của 'celebrate' (ăn mừng).", words: [ {w:"celebrated", pos:"v", ipa:"ˈsɛləˌbreɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + tính từ 'successful' + danh từ chính 'project'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"successful", pos:"adj", ipa:"səkˈsɛsfəl"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ cách thức 'together'.", words: [ {w:"together", pos:"adv", ipa:"təˈɡɛðər"} ] }
  ]},
  466: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + 'office' (bổ nghĩa) + danh từ chính 'environment' (môi trường).", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"environment", pos:"n", ipa:"ɪnˈvaɪrənmənt"} ] },
    { role: "V", note: "Động từ (verb) - động từ nối 'feels' (tạo cảm giác), thêm -s vì chủ ngữ số ít.", words: [ {w:"feels", pos:"v", ipa:"fiːlz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ so sánh hơn 'much more welcoming' (thân thiện, dễ chịu hơn nhiều); 'welcoming' là tính từ.", words: [ {w:"much", pos:"adv", ipa:"mʌtʃ"}, {w:"more", pos:"adv", ipa:"mɔr"}, {w:"welcoming", pos:"adj", ipa:"ˈwɛlkəmɪŋ"} ] }
  ]},
  467: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', quá khứ đơn của 'update'.", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'meeting' (bổ nghĩa) + danh từ chính 'summary' (bản tóm tắt).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"summary", pos:"n", ipa:"ˈsʌməri"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh động từ 'sending' + tân ngữ 'it' (trước khi gửi nó).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"sending", pos:"v", ipa:"ˈsɛndɪŋ"}, {w:"it", pos:"pron", ipa:"ɪt"} ] }
  ]},
  468: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'check', động từ nguyên mẫu trong câu mệnh lệnh.", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'visitor' (bổ nghĩa) + danh từ chính 'list' (danh sách khách).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"visitor", pos:"n", ipa:"ˈvɪzətər"}, {w:"list", pos:"n", ipa:"lɪst"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ số lần 'one more time' (thêm một lần nữa).", words: [ {w:"one", pos:"det", ipa:"wʌn"}, {w:"more", pos:"det", ipa:"mɔr"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  469: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are'; 'are + preparing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - hiện tại phân từ 'preparing'.", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'documents'.", words: [ {w:"documents", pos:"n", ipa:"ˈdɑkjəmənts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + 'next week's' (sở hữu cách: của tuần tới) + danh từ 'audit' (đợt kiểm toán, kiểm tra).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"next", pos:"det", ipa:"nɛkst"}, {w:"week's", pos:"n", ipa:"wiːks"}, {w:"audit", pos:"n", ipa:"ˈɔdɪt"} ] }
  ]},
  470: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'finished', quá khứ đơn của 'finish'; finish + V-ing.", words: [ {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh động từ, 'organizing' + cụm danh từ 'the shared workspace' (khu vực làm việc chung).", words: [ {w:"organizing", pos:"v", ipa:"ˈɔrɡəˌnaɪzɪŋ"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"shared", pos:"adj", ipa:"ʃɛrd"}, {w:"workspace", pos:"n", ipa:"ˈwɝkˌspeɪs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  471: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại hoàn thành 'has + confirmed'; trạng từ 'already' (đã ... rồi) chen giữa trợ động từ và phân từ.", words: [ {w:"has", pos:"aux", ipa:"hæz"}, {w:"already", pos:"adv", ipa:"ɔlˈrɛdi"}, {w:"confirmed", pos:"v", ipa:"kənˈfɝmd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' + 'meeting' (bổ nghĩa) + danh từ chính 'time' (giờ họp ngày mai).", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  472: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'asked', quá khứ đơn của 'ask'; ask sb to V = yêu cầu ai làm gì.", words: [ {w:"asked", pos:"v", ipa:"æskt"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everyone'.", words: [ {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] },
    { role: "X", note: "Khác - cụm động từ nguyên mẫu có 'to' bổ sung cho tân ngữ: 'to arrive' + trạng từ 'early' (đến sớm).", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"arrive", pos:"v", ipa:"əˈraɪv"}, {w:"early", pos:"adv", ipa:"ˈɝli"} ] }
  ]},
  473: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'requested', quá khứ đơn của 'request'.", words: [ {w:"requested", pos:"v", ipa:"rɪˈkwɛstɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + 'product' (bổ nghĩa) + danh từ chính 'demonstration' (buổi giới thiệu sản phẩm).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"product", pos:"n", ipa:"ˈprɑdʌkt"}, {w:"demonstration", pos:"n", ipa:"ˌdɛmənˈstreɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday'.", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  474: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Can' đứng đầu câu hỏi, lời nhờ vả.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'send'.", words: [ {w:"send", pos:"v", ipa:"sɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + phân từ 'revised' (đã chỉnh sửa) + danh từ chính 'document'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"revised", pos:"adj", ipa:"rɪˈvaɪzd"}, {w:"document", pos:"n", ipa:"ˈdɑkjəmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  475: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'team'.", words: [ {w:"Our", pos:"det", ipa:"ˈaʊər"}, {w:"team", pos:"n", ipa:"tiːm"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'assignment' (nhiệm vụ được giao).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"assignment", pos:"n", ipa:"əˈsaɪnmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ cách thức, 'without' + danh từ số nhiều 'delays' (không bị chậm trễ).", words: [ {w:"without", pos:"prep", ipa:"wɪˈðaʊt"}, {w:"delays", pos:"n", ipa:"dɪˈleɪz"} ] }
  ]},
  476: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'save', động từ nguyên mẫu trong câu mệnh lệnh (lưu).", words: [ {w:"save", pos:"v", ipa:"seɪv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'presentation'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh động từ 'closing' + tân ngữ 'it' (trước khi đóng nó).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"closing", pos:"v", ipa:"ˈkloʊzɪŋ"}, {w:"it", pos:"pron", ipa:"ɪt"} ] }
  ]},
  477: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'received', quá khứ đơn của 'receive'.", words: [ {w:"received", pos:"v", ipa:"rɪˈsiːvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'helpful' (hữu ích) + danh từ số nhiều 'comments' (góp ý).", words: [ {w:"helpful", pos:"adj", ipa:"ˈhɛlpfəl"}, {w:"comments", pos:"n", ipa:"ˈkɑmɛnts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nguồn, 'from' + 'my supervisor'.", words: [ {w:"from", pos:"prep", ipa:"frəm"}, {w:"my", pos:"det", ipa:"maɪ"}, {w:"supervisor", pos:"n", ipa:"ˈsuːpərˌvaɪzər"} ] }
  ]},
  478: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is'; 'is + checking' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - hiện tại phân từ 'checking'.", words: [ {w:"checking", pos:"v", ipa:"ˈtʃɛkɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'conference room' (bổ nghĩa) + danh từ chính 'equipment' (thiết bị phòng họp, không đếm được).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"conference", pos:"n", ipa:"ˈkɑnfərəns"}, {w:"room", pos:"n", ipa:"ruːm"}, {w:"equipment", pos:"n", ipa:"ɪˈkwɪpmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now'.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  479: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', quá khứ đơn của 'solve'.", words: [ {w:"solved", pos:"v", ipa:"sɑlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'internet connection' (bổ nghĩa) + danh từ chính 'problem' (sự cố kết nối mạng).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"internet", pos:"n", ipa:"ˈɪntərˌnɛt"}, {w:"connection", pos:"n", ipa:"kəˈnɛkʃən"}, {w:"problem", pos:"n", ipa:"ˈprɑbləm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ cách thức 'quickly' (nhanh chóng).", words: [ {w:"quickly", pos:"adv", ipa:"ˈkwɪkli"} ] }
  ]},
  480: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'need', theo sau là to V (need to V = cần làm gì).", words: [ {w:"need", pos:"v", ipa:"niːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm động từ nguyên mẫu có 'to': 'to prepare for' (chuẩn bị cho) + cụm danh từ 'the customer visit' (chuyến thăm của khách hàng).", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"prepare", pos:"v", ipa:"prɪˈpɛr"}, {w:"for", pos:"prep", ipa:"fɔr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"visit", pos:"n", ipa:"ˈvɪzɪt"} ] }
  ]},
  481: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'meeting'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] },
    { role: "V", note: "Động từ (verb) - 'continued', quá khứ đơn của 'continue' (tiếp tục, kéo dài).", words: [ {w:"continued", pos:"v", ipa:"kənˈtɪnjuːd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'until' (cho đến) + tính từ 'late' + danh từ 'afternoon' (cuối buổi chiều).", words: [ {w:"until", pos:"prep", ipa:"ʌnˈtɪl"}, {w:"late", pos:"adj", ipa:"leɪt"}, {w:"afternoon", pos:"n", ipa:"ˌæftərˈnuːn"} ] }
  ]},
  482: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Could' đứng đầu câu hỏi, lời nhờ lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'review' (xem lại, góp ý).", words: [ {w:"review", pos:"v", ipa:"rɪˈvjuː"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'presentation'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + 'tomorrow' (trước ngày mai).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"tomorrow", pos:"n", ipa:"təˈmɑroʊ"} ] }
  ]},
  483: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'explained', quá khứ đơn của 'explain'.", words: [ {w:"explained", pos:"v", ipa:"ɪkˈspleɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'procedure' (quy trình).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"nuː"}, {w:"procedure", pos:"n", ipa:"prəˈsiːdʒər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ cách thức 'patiently' (kiên nhẫn).", words: [ {w:"patiently", pos:"adv", ipa:"ˈpeɪʃəntli"} ] }
  ]},
  484: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'interviewer' (người phỏng vấn).", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"interviewer", pos:"n", ipa:"ˈɪntərˌvjuər"} ] },
    { role: "V", note: "Động từ (verb) - 'thanked', quá khứ đơn của 'thank'.", words: [ {w:"thanked", pos:"v", ipa:"θæŋkt"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everyone'.", words: [ {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ lý do, 'for' + danh động từ 'attending' (thank sb for V-ing = cảm ơn ai vì đã làm gì).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"attending", pos:"v", ipa:"əˈtɛndɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  485: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'remember', động từ nguyên mẫu trong câu mệnh lệnh; remember + to V = nhớ làm việc gì.", words: [ {w:"remember", pos:"v", ipa:"rɪˈmɛmbər"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm động từ nguyên mẫu có 'to': 'to update' + cụm danh từ 'the project status' (tình trạng dự án).", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"update", pos:"v", ipa:"ʌpˈdeɪt"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"}, {w:"status", pos:"n", ipa:"ˈsteɪtəs"} ] }
  ]},
  486: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"niːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'more' (thêm) + danh từ số nhiều 'details' + cụm giới từ 'about the customer request' bổ nghĩa (chi tiết về yêu cầu của khách hàng).", words: [ {w:"more", pos:"det", ipa:"mɔr"}, {w:"details", pos:"n", ipa:"ˈdiːteɪlz"}, {w:"about", pos:"prep", ipa:"əˈbaʊt"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"request", pos:"n", ipa:"rɪˈkwɛst"} ] }
  ]},
  487: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'prepared', quá khứ đơn của 'prepare'.", words: [ {w:"prepared", pos:"v", ipa:"prɪˈpɛrd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'monthly' + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"monthly", pos:"adj", ipa:"ˈmʌnθli"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ cố định 'ahead of time' (trước thời hạn, sớm hơn dự kiến).", words: [ {w:"ahead", pos:"adv", ipa:"əˈhɛd"}, {w:"of", pos:"prep", ipa:"əv"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  488: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'attended', quá khứ đơn của 'attend' (tham dự, không cần giới từ).", words: [ {w:"attended", pos:"v", ipa:"əˈtɛndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + tính từ 'online' (trực tuyến) + danh từ chính 'workshop'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"online", pos:"adj", ipa:"ˌɑnˈlaɪn"}, {w:"workshop", pos:"n", ipa:"ˈwɝkˌʃɑp"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday'.", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  489: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = 'We are'; 'are + reviewing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - hiện tại phân từ 'reviewing' (đang xem lại).", words: [ {w:"reviewing", pos:"v", ipa:"rɪˈvjuɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'training' (bổ nghĩa) + danh từ số nhiều 'materials'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"materials", pos:"n", ipa:"məˈtɪriəlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ cách thức 'together'.", words: [ {w:"together", pos:"adv", ipa:"təˈɡɛðər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now'.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  490: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'appreciated', quá khứ đơn của 'appreciate'.", words: [ {w:"appreciated", pos:"v", ipa:"əˈpriːʃieɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + tính từ 'hard' + danh từ chính 'work' (hard work = sự chăm chỉ).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"hard", pos:"adj", ipa:"hɑːrd"}, {w:"work", pos:"n", ipa:"wɝːk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday'.", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  491: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - động từ nối 'looked' (trông có vẻ), quá khứ đơn của 'look'.", words: [ {w:"looked", pos:"v", ipa:"lʊkt"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ so sánh hơn, 'much' nhấn mạnh + 'busier' (busy -> busier, bận rộn hơn).", words: [ {w:"much", pos:"adv", ipa:"mʌtʃ"}, {w:"busier", pos:"adj", ipa:"ˈbɪziər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm so sánh, 'than' (hơn) + 'yesterday' (so với hôm qua).", words: [ {w:"than", pos:"prep", ipa:"ðæn"}, {w:"yesterday", pos:"n", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  492: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Can' đứng đầu câu hỏi, đề nghị.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'we'.", words: [ {w:"we", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính nguyên mẫu 'move' (dời, chuyển); move sth to + thời điểm.", words: [ {w:"move", pos:"v", ipa:"muːv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'meeting'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian đích, 'to' + danh từ riêng 'Friday' (sang thứ Sáu).", words: [ {w:"to", pos:"prep", ipa:"tə"}, {w:"Friday", pos:"n", ipa:"ˈfraɪdeɪ"} ] }
  ]},
  493: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + 'customer' (bổ nghĩa) + danh từ chính số ít 'request'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"request", pos:"n", ipa:"rɪˈkwɛst"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ cách thức 'successfully'.", words: [ {w:"successfully", pos:"adv", ipa:"səkˈsɛsfəli"} ] }
  ]},
  494: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'receptionist'.", words: [ {w:"Our", pos:"det", ipa:"ˈaʊər"}, {w:"receptionist", pos:"n", ipa:"rɪˈsɛpʃənɪst"} ] },
    { role: "V", note: "Động từ (verb) - 'prepared', quá khứ đơn của 'prepare'.", words: [ {w:"prepared", pos:"v", ipa:"prɪˈpɛrd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'visitor' (bổ nghĩa) + danh từ số nhiều 'badges' (thẻ khách).", words: [ {w:"visitor", pos:"n", ipa:"ˈvɪzətər"}, {w:"badges", pos:"n", ipa:"bædʒɪz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian 'this morning'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"morning", pos:"n", ipa:"ˈmɔrnɪŋ"} ] }
  ]},
  495: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'organize', động từ nguyên mẫu trong câu mệnh lệnh.", words: [ {w:"organize", pos:"v", ipa:"ˈɔrɡəˌnaɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định số nhiều 'these' + danh từ số nhiều 'files'.", words: [ {w:"these", pos:"det", ipa:"ðiːz"}, {w:"files", pos:"n", ipa:"faɪlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ cách thức, 'by' + danh từ 'department' (theo phòng ban).", words: [ {w:"by", pos:"prep", ipa:"baɪ"}, {w:"department", pos:"n", ipa:"ˈdiːpɑrtmənt"} ] }
  ]},
  496: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot', quá khứ của 'forget'; forget + to V = quên làm việc gì.", words: [ {w:"forgot", pos:"v", ipa:"fərˈɡɑt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm động từ nguyên mẫu có 'to': 'to update' + cụm danh từ 'my work calendar' (lịch làm việc của tôi).", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"update", pos:"v", ipa:"ʌpˈdeɪt"}, {w:"my", pos:"det", ipa:"maɪ"}, {w:"work", pos:"n", ipa:"wɝk"}, {w:"calendar", pos:"n", ipa:"ˈkæləndər"} ] }
  ]},
  497: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = 'She is'; 'is + answering' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - hiện tại phân từ 'answering' (đang trả lời).", words: [ {w:"answering", pos:"v", ipa:"ˈænsərɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'customer' (bổ nghĩa) + danh từ số nhiều 'emails'.", words: [ {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"emails", pos:"n", ipa:"ˈiːˌmeɪlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'from' + danh từ 'home' (từ nhà).", words: [ {w:"from", pos:"prep", ipa:"frəm"}, {w:"home", pos:"n", ipa:"hoʊm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  498: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', quá khứ đơn của 'review'.", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjuːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'final' (cuối cùng) + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"final", pos:"adj", ipa:"ˈfaɪnəl"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh từ 'submission' (việc nộp).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"submission", pos:"n", ipa:"səbˈmɪʃən"} ] }
  ]},
  499: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại hoàn thành 'have + achieved' (đã đạt được).", words: [ {w:"have", pos:"aux", ipa:"hæv"}, {w:"achieved", pos:"v", ipa:"əˈtʃiːvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'all' + 'our' + tính từ 'weekly' + danh từ số nhiều 'goals' (tất cả mục tiêu tuần).", words: [ {w:"all", pos:"det", ipa:"ɔl"}, {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"weekly", pos:"adj", ipa:"ˈwiːkli"}, {w:"goals", pos:"n", ipa:"ɡoʊlz"} ] }
  ]},
  500: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'approved', quá khứ đơn của 'approve' (phê duyệt).", words: [ {w:"approved", pos:"v", ipa:"əˈpruvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + danh từ chính 'proposal' (đề xuất).", words: [ {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"proposal", pos:"n", ipa:"prəˈpoʊzəl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ cách thức, 'without' + 'any' + danh từ số nhiều 'changes' (không có thay đổi nào).", words: [ {w:"without", pos:"prep", ipa:"wɪˈðaʊt"}, {w:"any", pos:"det", ipa:"ˈɛni"}, {w:"changes", pos:"n", ipa:"ˈtʃeɪndʒɪz"} ] }
  ]}
};
