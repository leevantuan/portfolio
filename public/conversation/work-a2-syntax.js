/* Talk · Mẫu câu đi làm A2 — phân tích câu (thành phần + từ loại + IPA từng từ).
   key = id của CARDS trong work-phrases.js (id = vị trí trong WORK_PHRASES + 1).
   role: S Chủ ngữ · V Động từ · O Tân ngữ · C Bổ ngữ · A Trạng ngữ · X Khác
   pos : n Danh · v Động · aux Trợ động · adj Tính · adv Trạng · det Hạn định · pron Đại · prep Giới · conj Liên · int Thán · part Tiểu từ ('to' trước động từ nguyên mẫu)
   Dạng rút gọn (I'm, it's, don't...) giữ nguyên 1 từ, đặt trong khối thành phần chính, note ghi dạng đầy đủ.
   IPA từng từ lấy nguyên từ chuỗi ipa của câu trong work-a2-data.js (từ nối gạch có IPA 2 token thì ipa gồm cả 2 token).
   Kiểm tra: node tools/check-work-a1-syntax.js --level a2 */
window.WORK_SYNTAX = {
  1: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ tần suất 'usually' (thường thường), đứng trước động từ thường.", words: [ {w:"usually", pos:"adv", ipa:"ˈjuːʒuəli"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'start', thì hiện tại đơn chỉ thói quen.", words: [ {w:"start", pos:"v", ipa:"stɑːrt"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'work' (start work = bắt đầu làm việc).", words: [ {w:"work", pos:"n", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'early' (sớm).", words: [ {w:"early", pos:"adv", ipa:"ˈɜːrli"} ] }
  ]},
  2: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ tần suất 'always' (luôn luôn), đứng trước động từ thường.", words: [ {w:"always", pos:"adv", ipa:"ˈɔːlweɪz"} ] },
    { role: "V", note: "Động từ (verb) - 'checks', thêm -s vì chủ ngữ ngôi thứ ba số ít, thì hiện tại đơn.", words: [ {w:"checks", pos:"v", ipa:"tʃɛks"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'her' + danh từ chính 'email'.", words: [ {w:"her", pos:"det", ipa:"hɜːr"}, {w:"email", pos:"n", ipa:"ˈiːmeɪl"} ] }
  ]},
  3: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is looking'; look for = tìm kiếm ('for' là giới từ đi kèm).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"looking", pos:"v", ipa:"ˈlʊkɪŋ"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'a' + danh từ chính 'job'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  4: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need' (cần).", words: [ {w:"need", pos:"v", ipa:"niːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm động từ nguyên mẫu có 'to' (to-infinitive): need to + V = cần làm gì; 'this' là đại từ làm tân ngữ của 'finish'.", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"finish", pos:"v", ipa:"ˈfɪnɪʃ"}, {w:"this", pos:"pron", ipa:"ðɪs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today' (hôm nay).", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  5: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is talking'; talk to sb = nói chuyện với ai ('to' là giới từ).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"talking", pos:"v", ipa:"ˈtɔːkɪŋ"}, {w:"to", pos:"prep", ipa:"tə"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'her' + danh từ chính 'boss'.", words: [ {w:"her", pos:"det", ipa:"hɜːr"}, {w:"boss", pos:"n", ipa:"bɒs"} ] }
  ]},
  6: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'applied', quá khứ đơn của 'apply'; apply for = nộp đơn xin ('for' là giới từ).", words: [ {w:"applied", pos:"v", ipa:"əˈplaɪd"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'a' + tính từ 'new' + danh từ chính 'job'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  7: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'work', thì hiện tại đơn chỉ thói quen.", words: [ {w:"work", pos:"v", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm chỉ tần suất, số từ 'five' + 'days', 'a week' = mỗi tuần (năm ngày một tuần).", words: [ {w:"five", pos:"det", ipa:"faɪv"}, {w:"days", pos:"n", ipa:"deɪz"}, {w:"a", pos:"det", ipa:"ə"}, {w:"week", pos:"n", ipa:"wiːk"} ] }
  ]},
  8: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'finished', quá khứ đơn của 'finish' (có quy tắc, thêm -ed).", words: [ {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'her' + danh từ chính 'report'.", words: [ {w:"her", pos:"det", ipa:"hɜːr"}, {w:"report", pos:"n", ipa:"rɪˈpɔːrt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'early' (sớm).", words: [ {w:"early", pos:"adv", ipa:"ˈɜːrli"} ] }
  ]},
  9: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'works', thêm -s vì chủ ngữ ngôi thứ ba số ít, thì hiện tại đơn.", words: [ {w:"works", pos:"v", ipa:"wɜːrks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ so sánh hơn 'better' (dạng so sánh của 'well'), chỉ cách thức.", words: [ {w:"better", pos:"adv", ipa:"ˈbɛtər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'in the morning' = vào buổi sáng.", words: [ {w:"in", pos:"prep", ipa:"ɪn"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"morning", pos:"n", ipa:"ˈmɔːrnɪŋ"} ] }
  ]},
  10: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ tần suất 'usually', đứng trước động từ thường.", words: [ {w:"usually", pos:"adv", ipa:"ˈjuːʒuəli"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'eat', thì hiện tại đơn chỉ thói quen.", words: [ {w:"eat", pos:"v", ipa:"iːt"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'lunch' (eat lunch = ăn trưa, không dùng mạo từ).", words: [ {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ nơi chốn 'outside' (bên ngoài).", words: [ {w:"outside", pos:"adv", ipa:"ˌaʊtˈsaɪd"} ] }
  ]},
  11: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is waiting'; wait for = chờ đợi ('for' là giới từ).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"waiting", pos:"v", ipa:"ˈweɪtɪŋ"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'meeting'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  12: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot', quá khứ đơn bất quy tắc của 'forget'.", words: [ {w:"forgot", pos:"v", ipa:"fəˈɡɒt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm động từ nguyên mẫu có 'to' (to-infinitive): forget to + V = quên làm gì; 'the email' là tân ngữ của 'send'.", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"send", pos:"v", ipa:"sɛnd"}, {w:"the", pos:"det", ipa:"ðiː"}, {w:"email", pos:"n", ipa:"ˈiːmeɪl"} ] }
  ]},
  13: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'am learning' (am + V-ing).", words: [ {w:"am", pos:"aux", ipa:"æm"}, {w:"learning", pos:"v", ipa:"ˈlɜːrnɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'new' + danh từ số nhiều 'skills'.", words: [ {w:"new", pos:"adj", ipa:"njuː"}, {w:"skills", pos:"n", ipa:"skɪlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'at work' = ở chỗ làm.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  14: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'asked', quá khứ đơn của 'ask'; ask sb sth = hỏi ai điều gì.", words: [ {w:"asked", pos:"v", ipa:"æskt"} ] },
    { role: "O", note: "Tân ngữ gián tiếp (indirect object) - cụm danh từ 'her boss', người được hỏi.", words: [ {w:"her", pos:"det", ipa:"hɜːr"}, {w:"boss", pos:"n", ipa:"bɒs"} ] },
    { role: "O", note: "Tân ngữ trực tiếp (direct object) - cụm danh từ, mạo từ 'a' + danh từ chính 'question'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"question", pos:"n", ipa:"ˈkwɛstʃən"} ] }
  ]},
  15: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'was', quá khứ đơn của 'is'.", words: [ {w:"was", pos:"v", ipa:"wɒz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'late' (muộn), mô tả chủ ngữ.", words: [ {w:"late", pos:"adj", ipa:"leɪt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'for work' (late for work = đi làm muộn).", words: [ {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  16: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'have' (có), thì hiện tại đơn.", words: [ {w:"have", pos:"v", ipa:"hæv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'too much' (quá nhiều) + danh từ không đếm được 'work'.", words: [ {w:"too", pos:"adv", ipa:"tuː"}, {w:"much", pos:"det", ipa:"mʌtʃ"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  17: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is presenting' (đang trình bày).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"presenting", pos:"v", ipa:"prɪˈzentɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"report", pos:"n", ipa:"rɪˈpɔːrt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ đối tượng nhận, 'to the team' (present sth to sb = trình bày cho ai).", words: [ {w:"to", pos:"prep", ipa:"tə"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"team", pos:"n", ipa:"tiːm"} ] }
  ]},
  18: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - phủ định hiện tại đơn, 'doesn't' = does not + động từ nguyên mẫu 'like'.", words: [ {w:"doesn't", pos:"aux", ipa:"ˈdʌznt"}, {w:"like", pos:"v", ipa:"laɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'his' + tính từ 'new' + danh từ chính 'boss'.", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"boss", pos:"n", ipa:"bɒs"} ] }
  ]},
  19: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need' (cần).", words: [ {w:"need", pos:"v", ipa:"niːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm động từ nguyên mẫu có 'to' (to-infinitive): need to + V = cần làm gì; 'a client' là tân ngữ của 'call'.", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"call", pos:"v", ipa:"kɔːl"}, {w:"a", pos:"det", ipa:"ə"}, {w:"client", pos:"n", ipa:"ˈklaɪənt"} ] }
  ]},
  20: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'worked', quá khứ đơn của 'work'.", words: [ {w:"worked", pos:"v", ipa:"wɜːrkt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'overtime' (work overtime = làm thêm giờ).", words: [ {w:"overtime", pos:"adv", ipa:"ˈoʊvərtaɪm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'last night' = tối qua, dấu hiệu quá khứ đơn.", words: [ {w:"last", pos:"det", ipa:"læst"}, {w:"night", pos:"n", ipa:"naɪt"} ] }
  ]},
  21: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is' (đi với ngôi thứ ba số ít).", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, 'good at' + cụm danh từ 'his job' (good at sth = giỏi về).", words: [ {w:"good", pos:"adj", ipa:"ɡʊd"}, {w:"at", pos:"prep", ipa:"æt"}, {w:"his", pos:"det", ipa:"hɪz"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  22: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'sent', quá khứ đơn bất quy tắc của 'send'.", words: [ {w:"sent", pos:"v", ipa:"sɛnt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"report", pos:"n", ipa:"rɪˈpɔːrt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this morning' = sáng nay.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"morning", pos:"n", ipa:"ˈmɔːrnɪŋ"} ] }
  ]},
  23: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'takes', thêm -s vì chủ ngữ ngôi thứ ba số ít, thì hiện tại đơn.", words: [ {w:"takes", pos:"v", ipa:"teɪks"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'notes' (take notes = ghi chép).", words: [ {w:"notes", pos:"n", ipa:"noʊts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'in' + 'every meeting' (trong mọi cuộc họp).", words: [ {w:"in", pos:"prep", ipa:"ɪn"}, {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  24: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is training' (đang đào tạo).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"training", pos:"v", ipa:"ˈtreɪnɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'a' + tính từ 'new' + danh từ chính 'employee'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"employee", pos:"n", ipa:"ɪmˈplɔɪiː"} ] }
  ]},
  25: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'enjoy', theo sau là V-ing (enjoy + V-ing).", words: [ {w:"enjoy", pos:"v", ipa:"ɪnˈdʒɔɪ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh động từ (gerund phrase), 'working' + 'with my team' (làm việc với nhóm của tôi).", words: [ {w:"working", pos:"v", ipa:"ˈwɜːrkɪŋ"}, {w:"with", pos:"prep", ipa:"wɪð"}, {w:"my", pos:"det", ipa:"maɪ"}, {w:"team", pos:"n", ipa:"tiːm"} ] }
  ]},
  26: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is' (đi với ngôi thứ ba số ít).", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'on a business trip' = đang đi công tác; 'business' bổ nghĩa cho 'trip'.", words: [ {w:"on", pos:"prep", ipa:"ɒn"}, {w:"a", pos:"det", ipa:"ə"}, {w:"business", pos:"n", ipa:"ˈbɪznəs"}, {w:"trip", pos:"n", ipa:"trɪp"} ] }
  ]},
  27: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'got', quá khứ đơn bất quy tắc của 'get' (nhận được).", words: [ {w:"got", pos:"v", ipa:"ɡɒt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'a' + danh từ chính 'promotion' (sự thăng chức).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"promotion", pos:"n", ipa:"prəˈmoʊʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'last month' = tháng trước.", words: [ {w:"last", pos:"det", ipa:"læst"}, {w:"month", pos:"n", ipa:"mʌnθ"} ] }
  ]},
  28: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'prefer' (thích hơn), theo sau là V-ing (prefer + V-ing).", words: [ {w:"prefer", pos:"v", ipa:"prɪˈfɜːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh động từ (gerund phrase), 'working from home' = làm việc tại nhà.", words: [ {w:"working", pos:"v", ipa:"ˈwɜːrkɪŋ"}, {w:"from", pos:"prep", ipa:"frəm"}, {w:"home", pos:"n", ipa:"hoʊm"} ] }
  ]},
  29: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'has', dạng của 'have' với ngôi thứ ba số ít.", words: [ {w:"has", pos:"v", ipa:"hæz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a lot of' (nhiều) + danh từ không đếm được 'experience' (kinh nghiệm).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"lot", pos:"n", ipa:"lɒt"}, {w:"of", pos:"prep", ipa:"əv"}, {w:"experience", pos:"n", ipa:"ɪkˈspɪəriəns"} ] }
  ]},
  30: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is talking' (đang nói chuyện).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"talking", pos:"v", ipa:"ˈtɔːkɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'on the phone' = qua điện thoại.", words: [ {w:"on", pos:"prep", ipa:"ɒn"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"phone", pos:"n", ipa:"foʊn"} ] }
  ]},
  31: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - phủ định hiện tại đơn, 'don't' = do not + động từ nguyên mẫu 'understand'.", words: [ {w:"don't", pos:"aux", ipa:"doʊnt"}, {w:"understand", pos:"v", ipa:"ˌʌndəˈstænd"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ chỉ định 'this' (điều này).", words: [ {w:"this", pos:"pron", ipa:"ðɪs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm 'at all' nhấn mạnh phủ định (hoàn toàn không).", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"all", pos:"pron", ipa:"ɔːl"} ] }
  ]},
  32: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'organized', quá khứ đơn của 'organize' (tổ chức).", words: [ {w:"organized", pos:"v", ipa:"ˈɔːrɡənaɪzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'team' bổ nghĩa + danh từ chính 'meeting'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"team", pos:"n", ipa:"tiːm"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  33: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'works', thêm -s vì chủ ngữ ngôi thứ ba số ít, thì hiện tại đơn.", words: [ {w:"works", pos:"v", ipa:"wɜːrks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'well' (tốt).", words: [ {w:"well", pos:"adv", ipa:"wɛl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'under pressure' = dưới áp lực.", words: [ {w:"under", pos:"prep", ipa:"ˈʌndər"}, {w:"pressure", pos:"n", ipa:"ˈprɛʃər"} ] }
  ]},
  34: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'arrived', quá khứ đơn của 'arrive'; arrive at + địa điểm = đến nơi.", words: [ {w:"arrived", pos:"v", ipa:"əˈraɪvd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'at the office' = ở văn phòng.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"the", pos:"det", ipa:"ðiː"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'early'.", words: [ {w:"early", pos:"adv", ipa:"ˈɜːrli"} ] }
  ]},
  35: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is reviewing' (đang xem xét lại).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"reviewing", pos:"v", ipa:"rɪˈvjuːɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'contract'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"contract", pos:"n", ipa:"ˈkɒntrækt"} ] }
  ]},
  36: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'missed', quá khứ đơn của 'miss' (lỡ, bỏ lỡ).", words: [ {w:"missed", pos:"v", ipa:"mɪst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'morning' bổ nghĩa + danh từ chính 'meeting'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"morning", pos:"n", ipa:"ˈmɔːrnɪŋ"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  37: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'have' (có), hiện tại đơn dùng cho lịch đã định.", words: [ {w:"have", pos:"v", ipa:"hæv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'job' bổ nghĩa + danh từ chính 'interview' (buổi phỏng vấn xin việc).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"job", pos:"n", ipa:"dʒɒb"}, {w:"interview", pos:"n", ipa:"ˈɪntəvjuː"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'tomorrow' (ngày mai).", words: [ {w:"tomorrow", pos:"adv", ipa:"təˈmɒroʊ"} ] }
  ]},
  38: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is' (đi với ngôi thứ ba số ít).", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, 'very' nhấn mạnh 'good at' + 'her job' (good at sth = giỏi về).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"good", pos:"adj", ipa:"ɡʊd"}, {w:"at", pos:"prep", ipa:"æt"}, {w:"her", pos:"det", ipa:"hɜːr"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  39: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'helped', quá khứ đơn của 'help'; help sb with sth = giúp ai việc gì.", words: [ {w:"helped", pos:"v", ipa:"hɛlpt"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ tân ngữ 'me'.", words: [ {w:"me", pos:"pron", ipa:"miː"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + cụm danh từ 'my report' (việc được giúp).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"my", pos:"det", ipa:"maɪ"}, {w:"report", pos:"n", ipa:"rɪˈpɔːrt"} ] }
  ]},
  40: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'talked', quá khứ đơn của 'talk'; talk to sb = nói chuyện với ai ('to' là giới từ).", words: [ {w:"talked", pos:"v", ipa:"tɔːkt"}, {w:"to", pos:"prep", ipa:"tə"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'my' + danh từ chính 'boss'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"boss", pos:"n", ipa:"bɒs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  41: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ tần suất 'usually', đứng trước động từ thường.", words: [ {w:"usually", pos:"adv", ipa:"ˈjuːʒuəli"} ] },
    { role: "V", note: "Động từ (verb) - 'works', thêm -s vì chủ ngữ ngôi thứ ba số ít, thì hiện tại đơn.", words: [ {w:"works", pos:"v", ipa:"wɜːrks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'until' + 'six' (đến sáu giờ); 'six' dùng như danh từ chỉ giờ.", words: [ {w:"until", pos:"prep", ipa:"ənˈtɪl"}, {w:"six", pos:"n", ipa:"sɪks"} ] }
  ]},
  42: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is preparing'; prepare for = chuẩn bị cho ('for' là giới từ).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"preparing", pos:"v", ipa:"prɪˈpɛərɪŋ"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'presentation'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"} ] }
  ]},
  43: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'printed', quá khứ đơn của 'print' (in).", words: [ {w:"printed", pos:"v", ipa:"ˈprɪntɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'document'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"document", pos:"n", ipa:"ˈdɒkjʊmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ chỉ thời gian, 'just now' = vừa nãy (đi với quá khứ đơn).", words: [ {w:"just", pos:"adv", ipa:"dʒʌst"}, {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  44: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'signed', quá khứ đơn của 'sign' (ký).", words: [ {w:"signed", pos:"v", ipa:"saɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'contract'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"contract", pos:"n", ipa:"ˈkɒntrækt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday' (hôm qua).", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  45: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is' (đi với ngôi thứ ba số ít).", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - so sánh nhất 'the best' (giỏi nhất), dạng so sánh nhất của 'good'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"best", pos:"adj", ipa:"bɛst"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ phạm vi, 'in our team' (trong nhóm chúng tôi).", words: [ {w:"in", pos:"prep", ipa:"ɪn"}, {w:"our", pos:"det", ipa:"aʊər"}, {w:"team", pos:"n", ipa:"tiːm"} ] }
  ]},
  46: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need' (cần).", words: [ {w:"need", pos:"v", ipa:"niːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm động từ nguyên mẫu có 'to' (to-infinitive): need to + V; 'my skills' là tân ngữ của 'improve'.", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"improve", pos:"v", ipa:"ɪmˈpruːv"}, {w:"my", pos:"det", ipa:"maɪ"}, {w:"skills", pos:"n", ipa:"skɪlz"} ] }
  ]},
  47: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'gave', quá khứ đơn bất quy tắc của 'give'; give sb sth = đưa cho ai cái gì.", words: [ {w:"gave", pos:"v", ipa:"ɡeɪv"} ] },
    { role: "O", note: "Tân ngữ gián tiếp (indirect object) - đại từ tân ngữ 'me' (người nhận).", words: [ {w:"me", pos:"pron", ipa:"miː"} ] },
    { role: "O", note: "Tân ngữ trực tiếp (direct object) - cụm danh từ, tính từ 'useful' + danh từ không đếm được 'feedback'.", words: [ {w:"useful", pos:"adj", ipa:"ˈjuːsfəl"}, {w:"feedback", pos:"n", ipa:"ˈfiːdbæk"} ] }
  ]},
  48: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is dealing'; deal with = xử lý, giải quyết ('with' là giới từ).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"dealing", pos:"v", ipa:"ˈdiːlɪŋ"}, {w:"with", pos:"prep", ipa:"wɪð"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'a' + danh từ chính 'complaint' (lời phàn nàn).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"complaint", pos:"n", ipa:"kəmˈpleɪnt"} ] }
  ]},
  49: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'finished', quá khứ đơn của 'finish'.", words: [ {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'all' + tính từ sở hữu 'my' + danh từ số nhiều 'tasks'.", words: [ {w:"all", pos:"det", ipa:"ɔːl"}, {w:"my", pos:"det", ipa:"maɪ"}, {w:"tasks", pos:"n", ipa:"tæsks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  50: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is attending' (đang tham gia).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"attending", pos:"v", ipa:"əˈtɛndɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'an' + tính từ 'online' + danh từ chính 'course'.", words: [ {w:"an", pos:"det", ipa:"ən"}, {w:"online", pos:"adj", ipa:"ˈɒnlaɪn"}, {w:"course", pos:"n", ipa:"kɔːrs"} ] }
  ]},
  51: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'resigned', quá khứ đơn của 'resign' (từ chức, nghỉ việc).", words: [ {w:"resigned", pos:"v", ipa:"rɪˈzaɪnd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'from' + cụm danh từ 'his job' (resign from = rời khỏi).", words: [ {w:"from", pos:"prep", ipa:"frəm"}, {w:"his", pos:"det", ipa:"hɪz"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday'.", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  52: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'am applying'; apply for = nộp đơn xin ('for' là giới từ).", words: [ {w:"am", pos:"aux", ipa:"æm"}, {w:"applying", pos:"v", ipa:"əˈplaɪɪŋ"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'a' + danh từ chính 'promotion'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"promotion", pos:"n", ipa:"prəˈmoʊʃən"} ] }
  ]},
  53: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'works', thêm -s vì chủ ngữ ngôi thứ ba số ít, thì hiện tại đơn.", words: [ {w:"works", pos:"v", ipa:"wɜːrks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'in' + cụm danh từ 'a big company'.", words: [ {w:"in", pos:"prep", ipa:"ɪn"}, {w:"a", pos:"det", ipa:"ə"}, {w:"big", pos:"adj", ipa:"bɪɡ"}, {w:"company", pos:"n", ipa:"ˈkʌmpəni"} ] }
  ]},
  54: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is' (đi với ngôi thứ ba số ít).", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ tần suất 'always', đứng SAU động từ to be.", words: [ {w:"always", pos:"adv", ipa:"ˈɔːlweɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm giới từ 'on time' (đúng giờ), mô tả chủ ngữ.", words: [ {w:"on", pos:"prep", ipa:"ɒn"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  55: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - phủ định hiện tại đơn, 'don't' = do not + động từ nguyên mẫu 'like'.", words: [ {w:"don't", pos:"aux", ipa:"doʊnt"}, {w:"like", pos:"v", ipa:"laɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh động từ (gerund phrase), 'working overtime' = làm thêm giờ.", words: [ {w:"working", pos:"v", ipa:"ˈwɜːrkɪŋ"}, {w:"overtime", pos:"adv", ipa:"ˈoʊvərtaɪm"} ] }
  ]},
  56: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', quá khứ đơn của 'update' (cập nhật).", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'her' + danh từ chính 'resume' (sơ yếu lý lịch).", words: [ {w:"her", pos:"det", ipa:"hɜːr"}, {w:"resume", pos:"n", ipa:"ˈrɛzjʊmeɪ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'last week' = tuần trước.", words: [ {w:"last", pos:"det", ipa:"læst"}, {w:"week", pos:"n", ipa:"wiːk"} ] }
  ]},
  57: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is' (đi với ngôi thứ ba số ít).", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, 'responsible for' + 'the project' (responsible for sth = chịu trách nhiệm về).", words: [ {w:"responsible", pos:"adj", ipa:"rɪˈspɒnsɪbl"}, {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"project", pos:"n", ipa:"ˈprɒdʒɛkt"} ] }
  ]},
  58: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'asked', quá khứ đơn của 'ask'; ask for = xin, yêu cầu ('for' là giới từ).", words: [ {w:"asked", pos:"v", ipa:"æskt"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ 'a day off' = một ngày nghỉ; 'off' là trạng từ bổ nghĩa cho 'day'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"day", pos:"n", ipa:"deɪ"}, {w:"off", pos:"adv", ipa:"ɒf"} ] }
  ]},
  59: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is chatting' (đang trò chuyện).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"chatting", pos:"v", ipa:"ˈtʃætɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + cụm danh từ 'her colleague' (với đồng nghiệp).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"her", pos:"det", ipa:"hɜːr"}, {w:"colleague", pos:"n", ipa:"ˈkɒliːɡ"} ] }
  ]},
  60: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is' (đi với ngôi thứ ba số ít).", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, 'stressed about' + 'the deadline' (căng thẳng vì hạn chót).", words: [ {w:"stressed", pos:"adj", ipa:"strɛst"}, {w:"about", pos:"prep", ipa:"əˈbaʊt"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"deadline", pos:"n", ipa:"ˈdɛdlaɪn"} ] }
  ]},
  61: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'submitted', quá khứ đơn của 'submit' (nộp), gấp đôi 't' trước -ed.", words: [ {w:"submitted", pos:"v", ipa:"səbˈmɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'my' + danh từ chính 'report'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"report", pos:"n", ipa:"rɪˈpɔːrt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'on time' = đúng giờ.", words: [ {w:"on", pos:"prep", ipa:"ɒn"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  62: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is learning'; learn to + V = học cách làm gì.", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"learning", pos:"v", ipa:"ˈlɜːrnɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm động từ nguyên mẫu có 'to' (to-infinitive); 'Excel' là danh từ riêng, tân ngữ của 'use'.", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"use", pos:"v", ipa:"juːz"}, {w:"Excel", pos:"n", ipa:"ˈɛksɛl"} ] }
  ]},
  63: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'joined', quá khứ đơn của 'join' (gia nhập).", words: [ {w:"joined", pos:"v", ipa:"dʒɔɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'company'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"company", pos:"n", ipa:"ˈkʌmpəni"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'last year' = năm ngoái.", words: [ {w:"last", pos:"det", ipa:"læst"}, {w:"year", pos:"n", ipa:"jɪər"} ] }
  ]},
  64: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ tần suất 'usually', đứng trước động từ thường.", words: [ {w:"usually", pos:"adv", ipa:"ˈjuːʒuəli"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'skip' (bỏ qua), thì hiện tại đơn.", words: [ {w:"skip", pos:"v", ipa:"skɪp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'lunch' bổ nghĩa + danh từ chính 'break' (giờ nghỉ trưa).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"lunch", pos:"n", ipa:"lʌntʃ"}, {w:"break", pos:"n", ipa:"breɪk"} ] }
  ]},
  65: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ 'get along with' = hòa hợp với; 'along' là tiểu từ (adv), 'with' là giới từ.", words: [ {w:"gets", pos:"v", ipa:"ɡɛts"}, {w:"along", pos:"adv", ipa:"əˈlɒŋ"}, {w:"with", pos:"prep", ipa:"wɪð"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everyone' (mọi người).", words: [ {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] }
  ]},
  66: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'gave', quá khứ đơn bất quy tắc của 'give' (give a presentation = thuyết trình).", words: [ {w:"gave", pos:"v", ipa:"ɡeɪv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'a' + tính từ 'great' + danh từ chính 'presentation'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"great", pos:"adj", ipa:"ɡreɪt"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  67: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need' (cần).", words: [ {w:"need", pos:"v", ipa:"niːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm động từ nguyên mẫu có 'to' (to-infinitive); meet the deadline = kịp hạn chót.", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"meet", pos:"v", ipa:"miːt"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"deadline", pos:"n", ipa:"ˈdɛdlaɪn"} ] }
  ]},
  68: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - phủ định hiện tại đơn, 'doesn't' = does not + động từ nguyên mẫu 'work'.", words: [ {w:"doesn't", pos:"aux", ipa:"ˈdʌznt"}, {w:"work", pos:"v", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'on weekends' = vào các ngày cuối tuần.", words: [ {w:"on", pos:"prep", ipa:"ɒn"}, {w:"weekends", pos:"n", ipa:"ˈwiːkɛndz"} ] }
  ]},
  69: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is handling' (đang phụ trách, xử lý).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"handling", pos:"v", ipa:"ˈhændlɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, số từ 'two' + danh từ số nhiều 'projects'.", words: [ {w:"two", pos:"det", ipa:"tuː"}, {w:"projects", pos:"n", ipa:"ˈprɒdʒɛkts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now' (hiện giờ).", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  70: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'like', thì hiện tại đơn.", words: [ {w:"like", pos:"v", ipa:"laɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + tính từ 'new' + danh từ 'office' bổ nghĩa + danh từ chính 'desk'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"}, {w:"desk", pos:"n", ipa:"dɛsk"} ] }
  ]},
  71: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ 'call in' (gọi báo về công ty), quá khứ đơn 'called'; 'in' là tiểu từ (adv). Call in sick = gọi báo nghỉ ốm.", words: [ {w:"called", pos:"v", ipa:"kɔːld"}, {w:"in", pos:"adv", ipa:"ɪn"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'sick' (ốm), chỉ tình trạng của chủ ngữ.", words: [ {w:"sick", pos:"adj", ipa:"sɪk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this morning' = sáng nay.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"morning", pos:"n", ipa:"ˈmɔːrnɪŋ"} ] }
  ]},
  72: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn của cụm động từ 'set up' (lắp đặt); 'up' là tiểu từ (adv).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"setting", pos:"v", ipa:"ˈsɛtɪŋ"}, {w:"up", pos:"adv", ipa:"ʌp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'projector' (máy chiếu).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"projector", pos:"n", ipa:"prəˈdʒɛktər"} ] }
  ]},
  73: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'work', thì hiện tại đơn.", words: [ {w:"work", pos:"v", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ so sánh hơn 'better' (dạng so sánh của 'well').", words: [ {w:"better", pos:"adv", ipa:"ˈbɛtər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ điều kiện, 'with' + tính từ 'clear' + danh từ 'guidance' (sự hướng dẫn rõ ràng).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"clear", pos:"adj", ipa:"klɪər"}, {w:"guidance", pos:"n", ipa:"ˈɡaɪdəns"} ] }
  ]},
  74: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is preparing' (đang chuẩn bị).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"preparing", pos:"v", ipa:"prɪˈpɛərɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'monthly' (hằng tháng) + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"monthly", pos:"adj", ipa:"ˈmʌnθli"}, {w:"report", pos:"n", ipa:"rɪˈpɔːrt"} ] }
  ]},
  75: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot', quá khứ đơn bất quy tắc của 'forget' (để quên).", words: [ {w:"forgot", pos:"v", ipa:"fəˈɡɒt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'his' + danh từ chính 'laptop'.", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"laptop", pos:"n", ipa:"ˈlæptɒp"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'at home' = ở nhà.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"home", pos:"n", ipa:"hoʊm"} ] }
  ]},
  76: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - phủ định hiện tại đơn, 'don't' = do not + động từ nguyên mẫu 'have'.", words: [ {w:"don't", pos:"aux", ipa:"doʊnt"}, {w:"have", pos:"v", ipa:"hæv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'enough' (đủ) + danh từ chính 'time'.", words: [ {w:"enough", pos:"det", ipa:"ɪˈnʌf"}, {w:"time", pos:"n", ipa:"taɪm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  77: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is copying' (đang sao chép).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"copying", pos:"v", ipa:"ˈkɑːpiɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'wrong' (sai) + danh từ chính 'file'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"wrong", pos:"adj", ipa:"rɒŋ"}, {w:"file", pos:"n", ipa:"faɪl"} ] }
  ]},
  78: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'stayed', quá khứ đơn của 'stay' (ở lại).", words: [ {w:"stayed", pos:"v", ipa:"steɪd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'at the office' = ở văn phòng.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"the", pos:"det", ipa:"ðiː"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'late' (muộn).", words: [ {w:"late", pos:"adv", ipa:"leɪt"} ] }
  ]},
  79: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'have' (có), thì hiện tại đơn.", words: [ {w:"have", pos:"v", ipa:"hæv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'tight' + danh từ chính 'schedule' (lịch kín, dày đặc).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"tight", pos:"adj", ipa:"taɪt"}, {w:"schedule", pos:"n", ipa:"ˈʃɛdjuːl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  80: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - phủ định của to be: 'is' + 'not' (không ở).", words: [ {w:"is", pos:"v", ipa:"ɪz"}, {w:"not", pos:"adv", ipa:"nɒt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'in the office' = trong văn phòng.", words: [ {w:"in", pos:"prep", ipa:"ɪn"}, {w:"the", pos:"det", ipa:"ðiː"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"} ] }
  ]},
  81: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', quá khứ đơn của 'solve' (giải quyết).", words: [ {w:"solved", pos:"v", ipa:"sɒlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'problem'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"problem", pos:"n", ipa:"ˈprɒbləm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'quickly' (nhanh chóng).", words: [ {w:"quickly", pos:"adv", ipa:"ˈkwɪkli"} ] }
  ]},
  82: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'enjoy', theo sau là V-ing (enjoy + V-ing).", words: [ {w:"enjoy", pos:"v", ipa:"ɪnˈdʒɔɪ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh động từ (gerund phrase), 'helping' + cụm danh từ 'my coworkers'.", words: [ {w:"helping", pos:"v", ipa:"ˈhɛlpɪŋ"}, {w:"my", pos:"det", ipa:"maɪ"}, {w:"coworkers", pos:"n", ipa:"ˈkoʊwɜːrkərz"} ] }
  ]},
  83: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is' (đi với ngôi thứ ba số ít).", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, 'good at' + V-ing 'managing time' (giỏi quản lý thời gian); sau giới từ dùng V-ing.", words: [ {w:"good", pos:"adj", ipa:"ɡʊd"}, {w:"at", pos:"prep", ipa:"æt"}, {w:"managing", pos:"v", ipa:"ˈmænɪdʒɪŋ"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  84: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ tần suất 'always', đứng trước động từ thường.", words: [ {w:"always", pos:"adv", ipa:"ˈɔːlweɪz"} ] },
    { role: "V", note: "Động từ (verb) - 'helps', thêm -s vì chủ ngữ ngôi thứ ba số ít, thì hiện tại đơn.", words: [ {w:"helps", pos:"v", ipa:"hɛlps"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'new' + danh từ số nhiều 'employees'.", words: [ {w:"new", pos:"adj", ipa:"njuː"}, {w:"employees", pos:"n", ipa:"ɪmˈplɔɪiːz"} ] }
  ]},
  85: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need' (cần).", words: [ {w:"need", pos:"v", ipa:"niːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm động từ nguyên mẫu có 'to' (to-infinitive); reply to sth = trả lời ('to' thứ hai là giới từ) + 'his email'.", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"reply", pos:"v", ipa:"rɪˈplaɪ"}, {w:"to", pos:"prep", ipa:"tə"}, {w:"his", pos:"det", ipa:"hɪz"}, {w:"email", pos:"n", ipa:"ˈiːmeɪl"} ] }
  ]},
  86: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is taking' (take a course = tham gia khóa học).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"taking", pos:"v", ipa:"ˈteɪkɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'training' bổ nghĩa + danh từ chính 'course' (khóa đào tạo).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"course", pos:"n", ipa:"kɔːrs"} ] }
  ]},
  87: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is meeting', diễn tả kế hoạch đã sắp xếp.", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"meeting", pos:"v", ipa:"ˈmiːtɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'a' + danh từ chính 'client' (khách hàng).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"client", pos:"n", ipa:"ˈklaɪənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  88: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'made', quá khứ đơn bất quy tắc của 'make' (make a mistake = mắc lỗi).", words: [ {w:"made", pos:"v", ipa:"meɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'a' + danh từ chính 'mistake'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"mistake", pos:"n", ipa:"mɪˈsteɪk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'at work' = ở chỗ làm.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  89: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ tần suất 'always', đứng trước động từ thường.", words: [ {w:"always", pos:"adv", ipa:"ˈɔːlweɪz"} ] },
    { role: "V", note: "Động từ (verb) - 'finishes', thêm -es vì chủ ngữ ngôi thứ ba số ít (động từ tận cùng -sh).", words: [ {w:"finishes", pos:"v", ipa:"ˈfɪnɪʃɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'work' (finish work = xong việc).", words: [ {w:"work", pos:"n", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'on time' = đúng giờ.", words: [ {w:"on", pos:"prep", ipa:"ɒn"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  90: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is chatting' (đang tán gẫu).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"chatting", pos:"v", ipa:"ˈtʃætɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm 'instead of' (thay vì) + V-ing 'working'; sau giới từ 'of' dùng V-ing.", words: [ {w:"instead", pos:"adv", ipa:"ɪnˈstɛd"}, {w:"of", pos:"prep", ipa:"əv"}, {w:"working", pos:"v", ipa:"ˈwɜːrkɪŋ"} ] }
  ]},
  91: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ tần suất 'usually', đứng trước động từ thường.", words: [ {w:"usually", pos:"adv", ipa:"ˈjuːʒuəli"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'review' (xem lại), thì hiện tại đơn.", words: [ {w:"review", pos:"v", ipa:"rɪˈvjuː"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'my' + danh từ chính 'work'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ số lần 'twice' (hai lần).", words: [ {w:"twice", pos:"adv", ipa:"twaɪs"} ] }
  ]},
  92: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is having' (have lunch = ăn trưa).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"having", pos:"v", ipa:"ˈhævɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'lunch' (không dùng mạo từ).", words: [ {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + danh từ số nhiều 'colleagues' (với đồng nghiệp).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"colleagues", pos:"n", ipa:"ˈkɒliːɡz"} ] }
  ]},
  93: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - cấu trúc tương lai 'be going to' + động từ nguyên mẫu 'quit' (sắp nghỉ việc); 'to' là tiểu từ.", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"going", pos:"v", ipa:"ˈɡoʊɪŋ"}, {w:"to", pos:"part", ipa:"tə"}, {w:"quit", pos:"v", ipa:"kwɪt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'soon' (sớm, sắp).", words: [ {w:"soon", pos:"adv", ipa:"suːn"} ] }
  ]},
  94: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'got', quá khứ đơn bất quy tắc của 'get' (nhận được).", words: [ {w:"got", pos:"v", ipa:"ɡɒt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'good' + danh từ không đếm được 'feedback' (phản hồi).", words: [ {w:"good", pos:"adj", ipa:"ɡʊd"}, {w:"feedback", pos:"n", ipa:"ˈfiːdbæk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nguồn, 'from' + cụm danh từ 'my boss'.", words: [ {w:"from", pos:"prep", ipa:"frəm"}, {w:"my", pos:"det", ipa:"maɪ"}, {w:"boss", pos:"n", ipa:"bɒs"} ] }
  ]},
  95: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - thì hiện tại tiếp diễn 'is working'; work on sth = làm, thực hiện ('on' là giới từ).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"working", pos:"v", ipa:"ˈwɜːrkɪŋ"}, {w:"on", pos:"prep", ipa:"ɒn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'a' + tính từ 'big' + danh từ chính 'project'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"big", pos:"adj", ipa:"bɪɡ"}, {w:"project", pos:"n", ipa:"ˈprɒdʒɛkt"} ] }
  ]},
  96: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'wants', thêm -s vì chủ ngữ ngôi thứ ba số ít; want to + V = muốn làm gì.", words: [ {w:"wants", pos:"v", ipa:"wɒnts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm động từ nguyên mẫu có 'to' (to-infinitive); 'more tasks' (nhiều việc hơn) là tân ngữ của 'handle'.", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"handle", pos:"v", ipa:"ˈhændl"}, {w:"more", pos:"det", ipa:"mɔːr"}, {w:"tasks", pos:"n", ipa:"tæsks"} ] }
  ]},
  97: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'take', thì hiện tại đơn chỉ thói quen (take the bus = đi xe buýt).", words: [ {w:"take", pos:"v", ipa:"teɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'bus'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"bus", pos:"n", ipa:"bʌs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ hướng, 'to' + danh từ 'work' (đến chỗ làm).", words: [ {w:"to", pos:"prep", ipa:"tə"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  98: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'reminded', quá khứ đơn của 'remind'; remind sb about sth = nhắc ai về việc gì.", words: [ {w:"reminded", pos:"v", ipa:"rɪˈmaɪndɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ tân ngữ 'me'.", words: [ {w:"me", pos:"pron", ipa:"miː"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'about' + cụm danh từ 'the meeting' (về cuộc họp).", words: [ {w:"about", pos:"prep", ipa:"əˈbaʊt"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  99: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is' (đi với ngôi thứ ba số ít).", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm danh từ, 'the' + tính từ 'new' + danh từ 'team' bổ nghĩa + danh từ chính 'leader' (trưởng nhóm).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"team", pos:"n", ipa:"tiːm"}, {w:"leader", pos:"n", ipa:"ˈliːdər"} ] }
  ]},
  100: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ nối 'feel' (cảm thấy), theo sau là tính từ.", words: [ {w:"feel", pos:"v", ipa:"fiːl"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, 'proud of' + cụm danh từ 'my work' (proud of sth = tự hào về).", words: [ {w:"proud", pos:"adj", ipa:"praʊd"}, {w:"of", pos:"prep", ipa:"əv"}, {w:"my", pos:"det", ipa:"maɪ"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  101: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'arrived', quá khứ đơn của 'arrive' (đến nơi).", words: [ {w:"arrived", pos:"v", ipa:"əˈraɪvd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'at' + danh từ 'work' (arrive at = đến nơi nào đó).", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɝk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'early'.", words: [ {w:"early", pos:"adv", ipa:"ˈɝli"} ] }
  ]},
  102: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'check' ở dạng nguyên mẫu, câu mệnh lệnh (imperative) không có chủ ngữ.", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định 'this' + danh từ chính 'email'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"email", pos:"n", ipa:"ˈiˌmeɪl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'first' (trước tiên).", words: [ {w:"first", pos:"adv", ipa:"fɝst"} ] }
  ]},
  103: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = We are, đại từ 'We' kèm to be 'are' rút gọn (trợ động từ của thì hiện tại tiếp diễn).", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'starting' (V-ing), thì hiện tại tiếp diễn (are + V-ing).", words: [ {w:"starting", pos:"v", ipa:"ˈstɑrtɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'meeting'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now'.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  104: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'finished', quá khứ đơn của 'finish'.", words: [ {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'her' + danh từ chính 'task'.", words: [ {w:"her", pos:"det", ipa:"hər"}, {w:"task", pos:"n", ipa:"tæsk"} ] }
  ]},
  105: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'needs', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"needs", pos:"v", ipa:"nidz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'more' (thêm) + danh từ 'printer' (bổ nghĩa) + danh từ chính 'paper' (giấy in).", words: [ {w:"more", pos:"det", ipa:"mɔr"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"}, {w:"paper", pos:"n", ipa:"ˈpeɪpər"} ] }
  ]},
  106: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'called', quá khứ đơn của 'call' (gọi điện).", words: [ {w:"called", pos:"v", ipa:"kɔld"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ tân ngữ 'me'.", words: [ {w:"me", pos:"pron", ipa:"mi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'earlier' (lúc nãy, dạng so sánh hơn của 'early').", words: [ {w:"earlier", pos:"adv", ipa:"ˈɝliər"} ] }
  ]},
  107: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'asked', quá khứ đơn của 'ask'.", words: [ {w:"asked", pos:"v", ipa:"æskt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (thêm một) + danh từ chính 'question'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"question", pos:"n", ipa:"ˈkwɛstʃən"} ] }
  ]},
  108: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ khuyết thiếu 'Can' đảo lên trước chủ ngữ để tạo câu hỏi (lời nhờ).", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - 'help' ở dạng nguyên mẫu sau 'Can'.", words: [ {w:"help", pos:"v", ipa:"hɛlp"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ tân ngữ 'me'.", words: [ {w:"me", pos:"pron", ipa:"mi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  109: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'Our' + danh từ chính 'team'.", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"team", pos:"n", ipa:"tim"} ] },
    { role: "V", note: "Động từ (verb) - 'works', thêm -s vì 'team' là danh từ số ít.", words: [ {w:"works", pos:"v", ipa:"wɝks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ chỉ cách thức, 'very' bổ nghĩa cho 'well' (rất tốt).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"well", pos:"adv", ipa:"wɛl"} ] }
  ]},
  110: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'open' ở dạng nguyên mẫu, câu mệnh lệnh (imperative).", words: [ {w:"open", pos:"v", ipa:"ˈoʊpən"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ ghép 'meeting room' (phòng họp, bổ nghĩa) + danh từ chính 'door'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"room", pos:"n", ipa:"ruːm"}, {w:"door", pos:"n", ipa:"dɔːr"} ] }
  ]},
  111: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'sent', quá khứ đơn bất quy tắc của 'send'.", words: [ {w:"sent", pos:"v", ipa:"sɛnt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday'.", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  112: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = She is, đại từ 'She' kèm to be 'is' rút gọn (trợ động từ thì hiện tại tiếp diễn).", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'answering' (V-ing), thì hiện tại tiếp diễn (is + V-ing).", words: [ {w:"answering", pos:"v", ipa:"ˈænsərɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ 'customer' (bổ nghĩa) + danh từ số nhiều 'emails'.", words: [ {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"emails", pos:"n", ipa:"ˈiˌmeɪlz"} ] }
  ]},
  113: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot', quá khứ đơn bất quy tắc của 'forget'.", words: [ {w:"forgot", pos:"v", ipa:"fərˈɡɑt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'his' + danh từ 'office' (bổ nghĩa) + danh từ chính 'key'.", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"key", pos:"n", ipa:"ki"} ] }
  ]},
  114: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (thêm một) + danh từ chính 'computer'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"computer", pos:"n", ipa:"kəmˈpjutər"} ] }
  ]},
  115: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'printer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"} ] },
    { role: "V", note: "Động từ (verb) - 'isn't' = is not + 'working', thì hiện tại tiếp diễn phủ định.", words: [ {w:"isn't", pos:"aux", ipa:"ˈɪzənt"}, {w:"working", pos:"v", ipa:"ˈwɝkɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  116: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ khuyết thiếu 'Could' đảo lên trước chủ ngữ, lời nhờ lịch sự hơn 'Can'.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - 'print' ở dạng nguyên mẫu sau 'Could'.", words: [ {w:"print", pos:"v", ipa:"prɪnt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định 'this' + danh từ chính 'document'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"document", pos:"n", ipa:"ˈdɑkjəmənt"} ] }
  ]},
  117: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker' (đồng nghiệp).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', quá khứ đơn của 'solve' (giải quyết).", words: [ {w:"solved", pos:"v", ipa:"sɑlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'problem'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"problem", pos:"n", ipa:"ˈprɑbləm"} ] }
  ]},
  118: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'interview'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"} ] },
    { role: "V", note: "Động từ (verb) - 'starts', hiện tại đơn chỉ sự việc theo lịch, thêm -s vì chủ ngữ số ít.", words: [ {w:"starts", pos:"v", ipa:"stɑrts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'soon' (sắp, chẳng bao lâu nữa).", words: [ {w:"soon", pos:"adv", ipa:"sun"} ] }
  ]},
  119: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'bring' ở dạng nguyên mẫu, câu mệnh lệnh (mang theo).", words: [ {w:"bring", pos:"v", ipa:"brɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ 'employee' (bổ nghĩa) + danh từ chính 'card' (thẻ nhân viên).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"employee", pos:"n", ipa:"ɛmˈplɔɪi"}, {w:"card", pos:"n", ipa:"kɑrd"} ] }
  ]},
  120: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'your' + danh từ chính 'signature' (chữ ký).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"signature", pos:"n", ipa:"ˈsɪɡnətʃər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ nơi chốn 'here'.", words: [ {w:"here", pos:"adv", ipa:"hɪr"} ] }
  ]},
  121: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'is preparing', thì hiện tại tiếp diễn (is + V-ing).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' (của hôm nay) + danh từ chính 'schedule'.", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] }
  ]},
  122: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ đơn của 'answer'.", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' (mọi) + danh từ số ít 'customer'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'politely' (một cách lịch sự).", words: [ {w:"politely", pos:"adv", ipa:"pəˈlaɪtli"} ] }
  ]},
  123: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = We are, đại từ 'We' kèm to be 'are' rút gọn (trợ động từ thì hiện tại tiếp diễn).", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'having' (V-ing), thì hiện tại tiếp diễn; 'have lunch' = ăn trưa.", words: [ {w:"having", pos:"v", ipa:"ˈhævɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'lunch' (bữa trưa).", words: [ {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'together' (cùng nhau).", words: [ {w:"together", pos:"adv", ipa:"təˈɡɛðər"} ] }
  ]},
  124: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'boss' (sếp).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"boss", pos:"n", ipa:"bɒs"} ] },
    { role: "V", note: "Động từ (verb) - 'changed', quá khứ đơn của 'change'.", words: [ {w:"changed", pos:"v", ipa:"tʃeɪndʒd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'time'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  125: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - động từ nối (linking verb) 'feels', thêm -s vì chủ ngữ số ít.", words: [ {w:"feels", pos:"v", ipa:"filz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, 'very' + tính từ chính 'quiet' (yên tĩnh).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"quiet", pos:"adj", ipa:"ˈkwaɪət"} ] }
  ]},
  126: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ khuyết thiếu 'Can' đảo lên trước chủ ngữ để hỏi ý kiến/đề nghị.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'we'.", words: [ {w:"we", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'talk' ở dạng nguyên mẫu sau 'Can'.", words: [ {w:"talk", pos:"v", ipa:"tɔk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + danh từ 'lunch' (sau bữa trưa).", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] }
  ]},
  127: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'finished', quá khứ đơn của 'finish'.", words: [ {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'project'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'early'.", words: [ {w:"early", pos:"adv", ipa:"ˈɝli"} ] }
  ]},
  128: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'supervisor' (người giám sát, trưởng nhóm).", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"supervisor", pos:"n", ipa:"ˈsupərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'checked', quá khứ đơn của 'check'.", words: [ {w:"checked", pos:"v", ipa:"tʃɛkt"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everything' (mọi thứ).", words: [ {w:"everything", pos:"pron", ipa:"ˈɛvriˌθɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'carefully' (cẩn thận).", words: [ {w:"carefully", pos:"adv", ipa:"ˈkɛrfəli"} ] }
  ]},
  129: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'close' ở dạng nguyên mẫu, câu mệnh lệnh (imperative).", words: [ {w:"close", pos:"v", ipa:"kloʊz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'laptop'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"laptop", pos:"n", ipa:"ˈlæpˌtɑp"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now'.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  130: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot', quá khứ đơn bất quy tắc của 'forget'.", words: [ {w:"forgot", pos:"v", ipa:"fərˈɡɑt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'work' (bổ nghĩa) + danh từ chính 'badge' (thẻ đeo nhân viên).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"work", pos:"n", ipa:"wɝk"}, {w:"badge", pos:"n", ipa:"bædʒ"} ] }
  ]},
  131: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = She is, đại từ 'She' kèm to be 'is' rút gọn (trợ động từ thì hiện tại tiếp diễn).", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'talking' (V-ing), thì hiện tại tiếp diễn; 'talk with' = nói chuyện với.", words: [ {w:"talking", pos:"v", ipa:"ˈtɔkɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + cụm danh từ 'a client' (khách hàng).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"a", pos:"det", ipa:"ə"}, {w:"client", pos:"n", ipa:"ˈklaɪənt"} ] }
  ]},
  132: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'fixed', quá khứ đơn của 'fix' (sửa).", words: [ {w:"fixed", pos:"v", ipa:"fɪkst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'office' (bổ nghĩa) + danh từ chính 'printer'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"} ] }
  ]},
  133: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'have', thì hiện tại đơn.", words: [ {w:"have", pos:"v", ipa:"hæv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'enough' (đủ) + danh từ số nhiều 'chairs'.", words: [ {w:"enough", pos:"det", ipa:"ɪˈnʌf"}, {w:"chairs", pos:"n", ipa:"tʃɛrz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  134: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'receptionist' (lễ tân).", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"receptionist", pos:"n", ipa:"rɪˈsɛpʃənɪst"} ] },
    { role: "V", note: "Động từ (verb) - 'welcomed', quá khứ đơn của 'welcome' (chào đón).", words: [ {w:"welcomed", pos:"v", ipa:"ˈwɛlkəmd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' (mọi) + danh từ số ít 'visitor' (khách đến thăm).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"visitor", pos:"n", ipa:"ˈvɪzɪtər"} ] }
  ]},
  135: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'answer' ở dạng nguyên mẫu, câu mệnh lệnh (imperative) - 'answer the phone' = nghe máy.", words: [ {w:"answer", pos:"v", ipa:"ˈænsər"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'phone'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"phone", pos:"n", ipa:"foʊn"} ] }
  ]},
  136: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'more' (thêm) + danh từ 'writing' (bổ nghĩa) + danh từ chính 'paper' (giấy viết).", words: [ {w:"more", pos:"det", ipa:"mɔr"}, {w:"writing", pos:"n", ipa:"ˈraɪtɪŋ"}, {w:"paper", pos:"n", ipa:"ˈpeɪpər"} ] }
  ]},
  137: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'shared', quá khứ đơn của 'share' (chia sẻ).", words: [ {w:"shared", pos:"v", ipa:"ʃɛrd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'helpful' (hữu ích) + danh từ không đếm được 'information'.", words: [ {w:"helpful", pos:"adj", ipa:"ˈhɛlpfəl"}, {w:"information", pos:"n", ipa:"ˌɪnfərˈmeɪʃən"} ] }
  ]},
  138: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'is joining', thì hiện tại tiếp diễn (is + V-ing), 'join' = tham gia.", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"joining", pos:"v", ipa:"ˈdʒɔɪnɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'our' + danh từ chính 'team'.", words: [ {w:"our", pos:"det", ipa:"aʊr"}, {w:"team", pos:"n", ipa:"tim"} ] }
  ]},
  139: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = We are, đại từ 'We' kèm to be 'are' rút gọn (trợ động từ thì hiện tại tiếp diễn).", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'waiting for' (V-ing + giới từ), thì hiện tại tiếp diễn; 'wait for' = chờ đợi.", words: [ {w:"waiting", pos:"v", ipa:"ˈweɪtɪŋ"}, {w:"for", pos:"prep", ipa:"fɔr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'manager'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] }
  ]},
  140: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'desk' (bàn làm việc).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"desk", pos:"n", ipa:"dɛsk"} ] },
    { role: "V", note: "Động từ (verb) - động từ nối (linking verb) 'looks' (trông có vẻ), thêm -s vì chủ ngữ số ít.", words: [ {w:"looks", pos:"v", ipa:"lʊks"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, 'very' + tính từ chính 'clean' (sạch sẽ, gọn gàng).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"clean", pos:"adj", ipa:"klin"} ] }
  ]},
  141: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - động từ nối (linking verb) 'looked' (trông có vẻ), quá khứ đơn.", words: [ {w:"looked", pos:"v", ipa:"lʊkt"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'satisfied' (hài lòng), mô tả trạng thái chủ ngữ.", words: [ {w:"satisfied", pos:"adj", ipa:"ˈsætɪsfaɪd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  142: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ khuyết thiếu 'Can' đảo lên trước chủ ngữ để xin phép.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'leave' ở dạng nguyên mẫu sau 'Can' (rời đi).", words: [ {w:"leave", pos:"v", ipa:"liv"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'work' (leave work = tan làm, về).", words: [ {w:"work", pos:"n", ipa:"wɝk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'early'.", words: [ {w:"early", pos:"adv", ipa:"ˈɝli"} ] }
  ]},
  143: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'meeting'.", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] },
    { role: "V", note: "Động từ (verb) - 'ended', quá khứ đơn của 'end' (kết thúc).", words: [ {w:"ended", pos:"v", ipa:"ˈɛndɪd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'on time' (đúng giờ), 'on' + danh từ 'time'.", words: [ {w:"on", pos:"prep", ipa:"ɑn"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  144: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'save' ở dạng nguyên mẫu, câu mệnh lệnh (imperative) - lưu.", words: [ {w:"save", pos:"v", ipa:"seɪv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định 'this' + danh từ chính 'file'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"file", pos:"n", ipa:"faɪl"} ] }
  ]},
  145: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'checked', quá khứ đơn của 'check'.", words: [ {w:"checked", pos:"v", ipa:"tʃɛkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'schedule' (lịch).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ tần suất 'twice' (hai lần).", words: [ {w:"twice", pos:"adv", ipa:"twaɪs"} ] }
  ]},
  146: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = She is, đại từ 'She' kèm to be 'is' rút gọn (trợ động từ thì hiện tại tiếp diễn).", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'making' (V-ing), thì hiện tại tiếp diễn; 'make coffee' = pha cà phê.", words: [ {w:"making", pos:"v", ipa:"ˈmeɪkɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'coffee'.", words: [ {w:"coffee", pos:"n", ipa:"ˈkɔfi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ đối tượng hưởng, 'for' + đại từ bất định 'everyone' (cho mọi người).", words: [ {w:"for", pos:"prep", ipa:"fɔr"}, {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] }
  ]},
  147: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'found', quá khứ đơn bất quy tắc của 'find' (tìm thấy).", words: [ {w:"found", pos:"v", ipa:"faʊnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'missing' (bị thất lạc) + danh từ chính 'document'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"missing", pos:"adj", ipa:"ˈmɪsɪŋ"}, {w:"document", pos:"n", ipa:"ˈdɑkjəmənt"} ] }
  ]},
  148: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = We are, đại từ 'We' kèm to be 'are' rút gọn (trợ động từ thì hiện tại tiếp diễn).", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'planning' (V-ing), thì hiện tại tiếp diễn (lên kế hoạch).", words: [ {w:"planning", pos:"v", ipa:"ˈplænɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'next' + sở hữu cách 'week's' (của tuần sau) + danh từ chính 'tasks'.", words: [ {w:"next", pos:"adj", ipa:"nɛkst"}, {w:"week's", pos:"n", ipa:"wiks"}, {w:"tasks", pos:"n", ipa:"tæsks"} ] }
  ]},
  149: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'computer'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"computer", pos:"n", ipa:"kəmˈpjutər"} ] },
    { role: "V", note: "Động từ (verb) - 'runs' (chạy, hoạt động), thêm -s vì chủ ngữ số ít.", words: [ {w:"runs", pos:"v", ipa:"rʌnz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ so sánh hơn, 'much' nhấn mạnh 'faster' (nhanh hơn nhiều).", words: [ {w:"much", pos:"adv", ipa:"mʌtʃ"}, {w:"faster", pos:"adv", ipa:"ˈfæstər"} ] }
  ]},
  150: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'wait' ở dạng nguyên mẫu, câu mệnh lệnh (imperative) - đợi.", words: [ {w:"wait", pos:"v", ipa:"weɪt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'in' + cụm danh từ 'the lobby' (sảnh).", words: [ {w:"in", pos:"prep", ipa:"ɪn"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"lobby", pos:"n", ipa:"ˈlɑbi"} ] }
  ]},
  151: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot', quá khứ đơn bất quy tắc của 'forget'.", words: [ {w:"forgot", pos:"v", ipa:"fərˈɡɑːt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'password' (mật khẩu).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"password", pos:"n", ipa:"ˈpæswɜːrd"} ] }
  ]},
  152: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'needs', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"needs", pos:"v", ipa:"nidz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'more' (thêm) + danh từ số nhiều 'details' (chi tiết).", words: [ {w:"more", pos:"det", ipa:"mɔr"}, {w:"details", pos:"n", ipa:"dɪˈteɪlz"} ] }
  ]},
  153: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'training' (khóa đào tạo).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'successfully' (thành công).", words: [ {w:"successfully", pos:"adv", ipa:"səkˈsɛsfəli"} ] }
  ]},
  154: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ tần suất 'always', đứng trước động từ thường.", words: [ {w:"always", pos:"adv", ipa:"ˈɔlweɪz"} ] },
    { role: "V", note: "Động từ (verb) - 'arrives', hiện tại đơn chỉ thói quen, thêm -s vì ngôi thứ ba số ít.", words: [ {w:"arrives", pos:"v", ipa:"əˈraɪvz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + đại từ bất định 'everyone' (trước mọi người).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] }
  ]},
  155: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = We are, đại từ kèm to be rút gọn (trợ động từ thì hiện tại tiếp diễn).", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'discussing' (V-ing), thì hiện tại tiếp diễn; 'discuss' = thảo luận (không cần giới từ).", words: [ {w:"discussing", pos:"v", ipa:"dɪˈskʌsɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' (của ngày mai) + danh từ chính 'presentation' (bài thuyết trình).", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"} ] }
  ]},
  156: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'approved', quá khứ đơn của 'approve'.", words: [ {w:"approved", pos:"v", ipa:"əˈpruvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'request' (yêu cầu).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"request", pos:"n", ipa:"rɪˈkwɛst"} ] }
  ]},
  157: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'meeting'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] },
    { role: "V", note: "Động từ (verb) - 'lasted', quá khứ đơn của 'last' (kéo dài).", words: [ {w:"lasted", pos:"v", ipa:"ˈlæstɪd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ khoảng thời gian, số từ 'one' + danh từ 'hour'.", words: [ {w:"one", pos:"det", ipa:"wʌn"}, {w:"hour", pos:"n", ipa:"ˈaʊər"} ] }
  ]},
  158: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ khuyết thiếu 'Could' đảo lên trước chủ ngữ, lời nhờ lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - 'send' ở dạng nguyên mẫu sau 'Could'.", words: [ {w:"send", pos:"v", ipa:"sɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (thêm một) + danh từ chính 'email'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"email", pos:"n", ipa:"ˈiˌmeɪl"} ] }
  ]},
  159: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'team'.", words: [ {w:"Our", pos:"det", ipa:"aʊər"}, {w:"team", pos:"n", ipa:"tiːm"} ] },
    { role: "V", note: "Động từ (verb) - 'met', quá khứ đơn bất quy tắc của 'meet'; 'meet the deadline' = kịp thời hạn.", words: [ {w:"met", pos:"v", ipa:"met"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'deadline' (hạn chót).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"deadline", pos:"n", ipa:"ˈdedlaɪn"} ] }
  ]},
  160: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'turn on' (bật), câu mệnh lệnh; 'on' là tiểu từ.", words: [ {w:"turn", pos:"v", ipa:"tɝn"}, {w:"on", pos:"adv", ipa:"ɑn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'projector' (máy chiếu).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"projector", pos:"n", ipa:"prəˈdʒɛktər"} ] }
  ]},
  161: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'short' (ngắn) + danh từ chính 'meeting'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"short", pos:"adj", ipa:"ʃɔrt"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] }
  ]},
  162: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'organized', quá khứ đơn của 'organize'.", words: [ {w:"organized", pos:"v", ipa:"ˈɔːrɡənaɪzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'all' (tất cả) + 'the' + danh từ số nhiều 'documents'.", words: [ {w:"all", pos:"det", ipa:"ɔːl"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"documents", pos:"n", ipa:"ˈdɑːkjəmənts"} ] }
  ]},
  163: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'called ... back' (gọi lại), quá khứ đơn; phần 'called'.", words: [ {w:"called", pos:"v", ipa:"kɔld"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'customer', nằm giữa cụm động từ.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - tiểu từ 'back' của cụm động từ 'call back' (gọi lại).", words: [ {w:"back", pos:"adv", ipa:"bæk"} ] }
  ]},
  164: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = We are, đại từ kèm to be rút gọn (trợ động từ thì hiện tại tiếp diễn).", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'checking' (V-ing), thì hiện tại tiếp diễn.", words: [ {w:"checking", pos:"v", ipa:"ˈtʃɛkɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' (của hôm nay) + danh từ số nhiều 'orders' (đơn hàng).", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"orders", pos:"n", ipa:"ˈɔrdərz"} ] }
  ]},
  165: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker' (đồng nghiệp).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'offered', quá khứ đơn của 'offer'.", words: [ {w:"offered", pos:"v", ipa:"ˈɔfərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'helpful' + danh từ không đếm được 'advice' (lời khuyên).", words: [ {w:"helpful", pos:"adj", ipa:"ˈhɛlpfəl"}, {w:"advice", pos:"n", ipa:"ədˈvaɪs"} ] }
  ]},
  166: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - 'opened', quá khứ đơn của 'open' (mở cửa).", words: [ {w:"opened", pos:"v", ipa:"ˈoʊpənd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ, 'very' + trạng từ thời gian 'early' (rất sớm).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"early", pos:"adv", ipa:"ˈɝli"} ] }
  ]},
  167: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ khuyết thiếu 'Can' đảo lên trước chủ ngữ để tạo câu hỏi (lời nhờ).", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - 'explain' ở dạng nguyên mẫu sau 'Can' (giải thích).", words: [ {w:"explain", pos:"v", ipa:"ɪkˈspleɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định 'this' + danh từ chính 'report'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] }
  ]},
  168: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'finish' ở dạng nguyên mẫu, câu mệnh lệnh (imperative).", words: [ {w:"finish", pos:"v", ipa:"ˈfɪnɪʃ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'task'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"task", pos:"n", ipa:"tæsk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'first' (trước tiên).", words: [ {w:"first", pos:"adv", ipa:"fɝst"} ] }
  ]},
  169: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'printed', quá khứ đơn của 'print'.", words: [ {w:"printed", pos:"v", ipa:"ˈprɪntɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, số từ 'three' + tính từ 'extra' (thêm) + danh từ số nhiều 'copies' (bản sao).", words: [ {w:"three", pos:"det", ipa:"θri"}, {w:"extra", pos:"adj", ipa:"ˈɛkstrə"}, {w:"copies", pos:"n", ipa:"ˈkɑpiz"} ] }
  ]},
  170: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = She is, đại từ kèm to be rút gọn (trợ động từ thì hiện tại tiếp diễn).", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'updating' (V-ing), thì hiện tại tiếp diễn; 'update' = cập nhật.", words: [ {w:"updating", pos:"v", ipa:"ʌpˈdeɪtɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'project' (bổ nghĩa) + danh từ chính 'list'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"}, {w:"list", pos:"n", ipa:"lɪst"} ] }
  ]},
  171: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'accepted', quá khứ đơn của 'accept'.", words: [ {w:"accepted", pos:"v", ipa:"ækˈsɛptɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'schedule'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"nu"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] }
  ]},
  172: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', quá khứ đơn của 'solve'.", words: [ {w:"solved", pos:"v", ipa:"sɑlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'computer' (bổ nghĩa) + danh từ chính 'problem'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"computer", pos:"n", ipa:"kəmˈpjutər"}, {w:"problem", pos:"n", ipa:"ˈprɑbləm"} ] }
  ]},
  173: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'boss' (sếp).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"boss", pos:"n", ipa:"bɔs"} ] },
    { role: "V", note: "Động từ (verb) - 'thanked', quá khứ đơn của 'thank'.", words: [ {w:"thanked", pos:"v", ipa:"θæŋkt"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everyone' (mọi người).", words: [ {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  174: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'called', quá khứ đơn của 'call' (gọi điện).", words: [ {w:"called", pos:"v", ipa:"kɔld"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'again' (lại, lần nữa).", words: [ {w:"again", pos:"adv", ipa:"əˈɡɛn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  175: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'write' ở dạng nguyên mẫu, câu mệnh lệnh (imperative).", words: [ {w:"write", pos:"v", ipa:"raɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ 'email' (bổ nghĩa) + danh từ chính 'address' (địa chỉ email).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"email", pos:"n", ipa:"ˈiˌmeɪl"}, {w:"address", pos:"n", ipa:"əˈdrɛs"} ] }
  ]},
  176: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (thêm một) + danh từ 'office' (bổ nghĩa) + danh từ chính 'chair'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"chair", pos:"n", ipa:"tʃɛr"} ] }
  ]},
  177: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = She is, đại từ kèm to be rút gọn (trợ động từ thì hiện tại tiếp diễn).", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'attending' (V-ing), thì hiện tại tiếp diễn; 'attend' = tham dự.", words: [ {w:"attending", pos:"v", ipa:"əˈtɛndɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'online' (trực tuyến) + danh từ chính 'training'.", words: [ {w:"online", pos:"adj", ipa:"ˌɑnˈlaɪn"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"} ] }
  ]},
  178: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot', quá khứ đơn bất quy tắc của 'forget'.", words: [ {w:"forgot", pos:"v", ipa:"fərˈɡɑt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' (của ngày mai) + danh từ chính 'appointment' (cuộc hẹn).", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"appointment", pos:"n", ipa:"əˈpɔɪntmənt"} ] }
  ]},
  179: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = We are, đại từ kèm to be rút gọn (trợ động từ thì hiện tại tiếp diễn).", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'cleaning' (V-ing), thì hiện tại tiếp diễn.", words: [ {w:"cleaning", pos:"v", ipa:"ˈklinɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'room' (phòng họp).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"room", pos:"n", ipa:"rum"} ] }
  ]},
  180: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'supervisor' (trưởng nhóm).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"supervisor", pos:"n", ipa:"ˈsupərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'gave', quá khứ đơn bất quy tắc của 'give'.", words: [ {w:"gave", pos:"v", ipa:"ɡeɪv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'clear' (rõ ràng) + danh từ số nhiều 'instructions' (hướng dẫn).", words: [ {w:"clear", pos:"adj", ipa:"klɪr"}, {w:"instructions", pos:"n", ipa:"ɪnˈstrʌkʃənz"} ] }
  ]},
  181: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'interview'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"} ] },
    { role: "V", note: "Động từ (verb) - 'went', quá khứ đơn bất quy tắc của 'go' (go smoothly = diễn ra suôn sẻ).", words: [ {w:"went", pos:"v", ipa:"wɛnt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ chỉ cách thức, 'very' + 'smoothly' (rất suôn sẻ).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"smoothly", pos:"adv", ipa:"ˈsmuðli"} ] }
  ]},
  182: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ khuyết thiếu 'Can' đảo lên trước chủ ngữ để tạo câu hỏi (lời nhờ).", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - 'open' ở dạng nguyên mẫu sau 'Can'.", words: [ {w:"open", pos:"v", ipa:"ˈoʊpən"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định 'this' + danh từ chính 'spreadsheet' (bảng tính).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"spreadsheet", pos:"n", ipa:"ˈsprɛdˌʃit"} ] }
  ]},
  183: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'check' ở dạng nguyên mẫu, câu mệnh lệnh (imperative).", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'time' (giờ họp).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  184: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ đơn của 'answer'.", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' (mọi) + danh từ số ít 'email'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"email", pos:"n", ipa:"ˈiˌmeɪl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  185: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'brought', quá khứ đơn bất quy tắc của 'bring'.", words: [ {w:"brought", pos:"v", ipa:"brɔt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'fresh' (mới pha, tươi) + danh từ chính 'coffee'.", words: [ {w:"fresh", pos:"adj", ipa:"frɛʃ"}, {w:"coffee", pos:"n", ipa:"ˈkɔfi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  186: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'booked', quá khứ đơn bất quy tắc của 'book'.", words: [ {w:"booked", pos:"v", ipa:"bʊkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'conference' (bổ nghĩa) + danh từ chính 'room' (phòng hội nghị).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"conference", pos:"n", ipa:"ˈkɑnfərəns"}, {w:"room", pos:"n", ipa:"rum"} ] }
  ]},
  187: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu 'should' (nên) + động từ nguyên mẫu 'leave'.", words: [ {w:"should", pos:"aux", ipa:"ʃʊd"}, {w:"leave", pos:"v", ipa:"liv"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'work' (leave work = tan làm).", words: [ {w:"work", pos:"n", ipa:"wɝk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now'.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  188: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker' (đồng nghiệp).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot', quá khứ đơn bất quy tắc của 'forget'.", words: [ {w:"forgot", pos:"v", ipa:"fərˈɡɑt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'his' + danh từ chính 'notebook' (sổ tay).", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"notebook", pos:"n", ipa:"ˈnoʊtˌbʊk"} ] }
  ]},
  189: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'appreciated', quá khứ đơn của 'appreciate' (đánh giá cao, trân trọng).", words: [ {w:"appreciated", pos:"v", ipa:"əˈpriʃiˌeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + danh từ chính 'service' (dịch vụ).", words: [ {w:"our", pos:"det", ipa:"aʊr"}, {w:"service", pos:"n", ipa:"ˈsɝvɪs"} ] }
  ]},
  190: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'copy' ở dạng nguyên mẫu, câu mệnh lệnh (imperative) - sao chép.", words: [ {w:"copy", pos:"v", ipa:"ˈkɑpi"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định số nhiều 'these' + danh từ số nhiều 'documents'.", words: [ {w:"these", pos:"det", ipa:"ðiz"}, {w:"documents", pos:"n", ipa:"ˈdɑkjəmənts"} ] }
  ]},
  191: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', quá khứ đơn của 'update'.", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'project' (bổ nghĩa) + danh từ chính 'status' (tình trạng, tiến độ).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"}, {w:"status", pos:"n", ipa:"ˈsteɪtəs"} ] }
  ]},
  192: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = She is, đại từ kèm to be rút gọn (trợ động từ thì hiện tại tiếp diễn).", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'waiting for' (V-ing + giới từ), thì hiện tại tiếp diễn; 'wait for' = chờ đợi.", words: [ {w:"waiting", pos:"v", ipa:"ˈweɪtɪŋ"}, {w:"for", pos:"prep", ipa:"fɔr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'reply' (phản hồi).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"reply", pos:"n", ipa:"rɪˈplaɪ"} ] }
  ]},
  193: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'needs', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"needs", pos:"v", ipa:"nidz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ so sánh hơn 'stronger' (mạnh hơn) + danh từ chính 'password'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"stronger", pos:"adj", ipa:"ˈstrɔŋɡər"}, {w:"password", pos:"n", ipa:"ˈpæsˌwɝd"} ] }
  ]},
  194: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = We are, đại từ kèm to be rút gọn (trợ động từ thì hiện tại tiếp diễn).", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'welcoming' (V-ing), thì hiện tại tiếp diễn; 'welcome' = chào đón.", words: [ {w:"welcoming", pos:"v", ipa:"ˈwɛlkəmɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'new' + danh từ số nhiều 'employees' (nhân viên).", words: [ {w:"new", pos:"adj", ipa:"nu"}, {w:"employees", pos:"n", ipa:"ɛmˈplɔɪiz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  195: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'smiled', quá khứ đơn của 'smile'.", words: [ {w:"smiled", pos:"v", ipa:"smaɪld"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'happily' (một cách vui vẻ).", words: [ {w:"happily", pos:"adv", ipa:"ˈhæpəli"} ] }
  ]},
  196: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'started', quá khứ đơn của 'start'.", words: [ {w:"started", pos:"v", ipa:"ˈstɑrtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (một ... khác) + danh từ chính 'task'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"task", pos:"n", ipa:"tæsk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  197: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'read' ở dạng nguyên mẫu, câu mệnh lệnh (imperative).", words: [ {w:"read", pos:"v", ipa:"rid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định 'this' + danh từ chính 'message' (tin nhắn).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"message", pos:"n", ipa:"ˈmɛsɪdʒ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'carefully' (kỹ, cẩn thận).", words: [ {w:"carefully", pos:"adv", ipa:"ˈkɛrfəli"} ] }
  ]},
  198: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = We are, đại từ kèm to be rút gọn (trợ động từ thì hiện tại tiếp diễn).", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'joining' (V-ing), thì hiện tại tiếp diễn; 'join' = tham gia.", words: [ {w:"joining", pos:"v", ipa:"ˈdʒɔɪnɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'video' (bổ nghĩa) + danh từ chính 'meeting' (họp trực tuyến).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"video", pos:"n", ipa:"ˈvɪdioʊ"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] }
  ]},
  199: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', quá khứ đơn của 'update'.", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'sales' (bổ nghĩa) + danh từ chính 'report' (báo cáo bán hàng).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"sales", pos:"n", ipa:"seɪlz"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] }
  ]},
  200: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'is checking', thì hiện tại tiếp diễn (is + V-ing).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"checking", pos:"v", ipa:"ˈtʃɛkɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' (mọi, từng) + danh từ số ít 'document'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"document", pos:"n", ipa:"ˈdɑkjəmənt"} ] }
  ]},
  201: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'boss'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"boss", pos:"n", ipa:"bɔs"} ] },
    { role: "V", note: "Động từ (verb) - 'sent', quá khứ bất quy tắc của 'send' (thì quá khứ đơn).", words: [ {w:"sent", pos:"v", ipa:"sɛnt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'new' + danh từ số nhiều 'instructions' (hướng dẫn).", words: [ {w:"new", pos:"adj", ipa:"nu"}, {w:"instructions", pos:"n", ipa:"ɪnˈstrʌkʃənz"} ] }
  ]},
  202: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'requested', quá khứ của 'request' (yêu cầu), thì quá khứ đơn.", words: [ {w:"requested", pos:"v", ipa:"rɪˈkwɛstɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'more' (thêm) + danh từ không đếm được 'information'.", words: [ {w:"more", pos:"det", ipa:"mɔr"}, {w:"information", pos:"n", ipa:"ˌɪnfərˈmeɪʃən"} ] }
  ]},
  203: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ khuyết thiếu 'Can' đứng đầu câu hỏi, dùng để nhờ vả lịch sự.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'forward' (chuyển tiếp) sau 'Can'.", words: [ {w:"forward", pos:"v", ipa:"ˈfɔrwərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định 'this' + danh từ chính 'email'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"email", pos:"n", ipa:"ˈiˌmeɪl"} ] }
  ]},
  204: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'Our' + danh từ chính 'team'.", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"team", pos:"n", ipa:"tim"} ] },
    { role: "V", note: "Động từ (verb) - 'finished', quá khứ của 'finish', thì quá khứ đơn.", words: [ {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everything' (mọi thứ).", words: [ {w:"everything", pos:"pron", ipa:"ˈɛvriˌθɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'early' (sớm).", words: [ {w:"early", pos:"adv", ipa:"ˈɝli"} ] }
  ]},
  205: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn; chủ ngữ 'you' được ẩn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'call' trong câu mệnh lệnh.", words: [ {w:"call", pos:"v", ipa:"kɔl"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ tân ngữ 'me'.", words: [ {w:"me", pos:"pron", ipa:"mi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + danh từ 'work' (after work = sau giờ làm).", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"work", pos:"n", ipa:"wɝk"} ] }
  ]},
  206: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'saved', quá khứ của 'save' (lưu), thì quá khứ đơn.", words: [ {w:"saved", pos:"v", ipa:"seɪvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + tính từ 'important' + danh từ số ít 'file'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"important", pos:"adj", ipa:"ɪmˈpɔrtənt"}, {w:"file", pos:"n", ipa:"faɪl"} ] }
  ]},
  207: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; 'is + printing' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'printing' (V-ing) của 'print' (in).", words: [ {w:"printing", pos:"v", ipa:"ˈprɪntɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' (của hôm nay) + danh từ chính 'documents'.", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"documents", pos:"n", ipa:"ˈdɑkjəmənts"} ] }
  ]},
  208: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot', quá khứ bất quy tắc của 'forget' (quên).", words: [ {w:"forgot", pos:"v", ipa:"fərˈɡɑt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'his' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'notes' (meeting notes = ghi chú cuộc họp).", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"notes", pos:"n", ipa:"noʊts"} ] }
  ]},
  209: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (thêm một) + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'room' (phòng họp).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"room", pos:"n", ipa:"rum"} ] }
  ]},
  210: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'printer' (máy in).", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"} ] },
    { role: "V", note: "Động từ (verb) - 'needs', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"needs", pos:"v", ipa:"nidz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'more' + danh từ không đếm được 'ink' (mực).", words: [ {w:"more", pos:"det", ipa:"mɔr"}, {w:"ink", pos:"n", ipa:"ɪŋk"} ] }
  ]},
  211: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Could' đứng đầu câu hỏi, nhờ vả lịch sự hơn 'Can'.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'check' (kiểm tra).", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'this' + danh từ chính 'number'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"number", pos:"n", ipa:"ˈnʌmbər"} ] }
  ]},
  212: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker' (đồng nghiệp).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'fixed', quá khứ của 'fix' (sửa), thì quá khứ đơn.", words: [ {w:"fixed", pos:"v", ipa:"fɪkst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'computer'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"computer", pos:"n", ipa:"kəmˈpjutər"} ] }
  ]},
  213: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'interview' (buổi phỏng vấn).", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"interview", pos:"n", ipa:"ˈɪntərvjuː"} ] },
    { role: "V", note: "Động từ (verb) - 'ended', quá khứ của 'end' (kết thúc), nội động từ không cần tân ngữ.", words: [ {w:"ended", pos:"v", ipa:"ˈɛndɪd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + 'morning' (sáng nay).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"morning", pos:"n", ipa:"ˈmɔːrnɪŋ"} ] }
  ]},
  214: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn; chủ ngữ 'you' được ẩn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'arrive' (đến nơi) trong câu mệnh lệnh.", words: [ {w:"arrive", pos:"v", ipa:"əˈraɪv"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm chỉ thời gian, số từ 'ten' + danh từ 'minutes' bổ nghĩa cho trạng từ 'early' (sớm mười phút).", words: [ {w:"ten", pos:"det", ipa:"tɛn"}, {w:"minutes", pos:"n", ipa:"ˈmɪnəts"}, {w:"early", pos:"adv", ipa:"ˈɝli"} ] }
  ]},
  215: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'opinion' (ý kiến).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"opinion", pos:"n", ipa:"əˈpɪnjən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  216: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ của 'answer' (answer the phone = nghe máy).", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'phone'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"phone", pos:"n", ipa:"foʊn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'quickly' (nhanh chóng).", words: [ {w:"quickly", pos:"adv", ipa:"ˈkwɪkli"} ] }
  ]},
  217: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ của 'complete' (hoàn thành).", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'his' + danh từ chính 'work'.", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"work", pos:"n", ipa:"wɝk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday', dấu hiệu thì quá khứ đơn.", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  218: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; 'are + reviewing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewing' (V-ing) của 'review' (xem xét lại).", words: [ {w:"reviewing", pos:"v", ipa:"rɪˈvjuɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'final' (cuối cùng) + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"final", pos:"adj", ipa:"ˈfaɪnəl"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] }
  ]},
  219: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ nối (linking verb) - 'looks' (trông có vẻ), thêm -s vì ngôi thứ ba số ít.", words: [ {w:"looks", pos:"v", ipa:"lʊks"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, trạng từ 'very' nhấn mạnh tính từ 'busy'.", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"busy", pos:"adj", ipa:"ˈbɪzi"} ] }
  ]},
  220: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ 'office' (bổ nghĩa) + danh từ chính 'lights' (đèn văn phòng).", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"lights", pos:"n", ipa:"laɪts"} ] },
    { role: "V", note: "Động từ nối (linking verb) - 'stayed', quá khứ của 'stay' (vẫn, giữ nguyên trạng thái).", words: [ {w:"stayed", pos:"v", ipa:"steɪd"} ] },
    { role: "C", note: "Bổ ngữ (complement) - trạng từ 'on' (đang bật), chỉ trạng thái của đèn (stay on = vẫn sáng).", words: [ {w:"on", pos:"adv", ipa:"ɑn"} ] }
  ]},
  221: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Can' đứng đầu câu hỏi, dùng để đề nghị.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'we'.", words: [ {w:"we", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'discuss' (thảo luận), không cần giới từ theo sau.", words: [ {w:"discuss", pos:"v", ipa:"dɪˈskʌs"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ chỉ định 'this'.", words: [ {w:"this", pos:"pron", ipa:"ðɪs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'later' (sau).", words: [ {w:"later", pos:"adv", ipa:"ˈleɪtər"} ] }
  ]},
  222: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'canceled', quá khứ của 'cancel' (hủy), thì quá khứ đơn.", words: [ {w:"canceled", pos:"v", ipa:"ˈkænsəld"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ chính 'meeting'.", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] }
  ]},
  223: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'supervisor' (người giám sát).", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"supervisor", pos:"n", ipa:"ˈsupərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'needs', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"needs", pos:"v", ipa:"nidz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'feedback' (phản hồi).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"feedback", pos:"n", ipa:"ˈfidˌbæk"} ] }
  ]},
  224: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn; chủ ngữ 'you' được ẩn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'bring' (mang theo) trong câu mệnh lệnh.", words: [ {w:"bring", pos:"v", ipa:"brɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'laptop'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"laptop", pos:"n", ipa:"ˈlæpˌtɑp"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'tomorrow'.", words: [ {w:"tomorrow", pos:"adv", ipa:"təˈmɑroʊ"} ] }
  ]},
  225: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot', quá khứ bất quy tắc của 'forget'.", words: [ {w:"forgot", pos:"v", ipa:"fərˈɡɑt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'office' (bổ nghĩa) + danh từ chính 'password' (mật khẩu).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"password", pos:"n", ipa:"ˈpæsˌwɝd"} ] }
  ]},
  226: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'helping' (V-ing) của 'help'.", words: [ {w:"helping", pos:"v", ipa:"ˈhɛlpɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'a' + tính từ 'new' + danh từ chính 'employee' (nhân viên).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"nu"}, {w:"employee", pos:"n", ipa:"ɛmˈplɔɪi"} ] }
  ]},
  227: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'closed', quá khứ của 'close' (đóng).", words: [ {w:"closed", pos:"v", ipa:"kloʊzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ 'office' (bổ nghĩa) + danh từ số ít 'window'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"window", pos:"n", ipa:"ˈwɪndoʊ"} ] }
  ]},
  228: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'have', thì hiện tại đơn.", words: [ {w:"have", pos:"v", ipa:"hæv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'busy' + danh từ chính 'afternoon' (một buổi chiều bận rộn).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"busy", pos:"adj", ipa:"ˈbɪzi"}, {w:"afternoon", pos:"n", ipa:"ˌæftərˈnun"} ] }
  ]},
  229: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'receptionist' (lễ tân).", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"receptionist", pos:"n", ipa:"rɪˈsɛpʃənɪst"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ của 'answer', ở đây không có tân ngữ.", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'politely' (lịch sự).", words: [ {w:"politely", pos:"adv", ipa:"pəˈlaɪtli"} ] }
  ]},
  230: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn; chủ ngữ 'you' được ẩn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'send' trong câu mệnh lệnh.", words: [ {w:"send", pos:"v", ipa:"sɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'invitation' (lời mời).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"invitation", pos:"n", ipa:"ˌɪnvəˈteɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  231: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ 'coffee' (bổ nghĩa) + danh từ chính 'break' (coffee break = giờ nghỉ uống cà phê).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"coffee", pos:"n", ipa:"ˈkɔfi"}, {w:"break", pos:"n", ipa:"breɪk"} ] }
  ]},
  232: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'explained', quá khứ của 'explain' (giải thích).", words: [ {w:"explained", pos:"v", ipa:"ɪkˈspleɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everything'.", words: [ {w:"everything", pos:"pron", ipa:"ˈɛvriˌθɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'clearly' (rõ ràng).", words: [ {w:"clearly", pos:"adv", ipa:"ˈklɪrli"} ] }
  ]},
  233: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'is preparing' (thì hiện tại tiếp diễn) + giới từ 'for' (prepare for = chuẩn bị cho).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"preparing", pos:"v", ipa:"prɪˈperɪŋ"}, {w:"for", pos:"prep", ipa:"fər"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' (của ngày mai) + danh từ chính 'meeting'.", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑːroʊz"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  234: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'waiting' (V-ing) + giới từ 'for' (wait for = chờ đợi).", words: [ {w:"waiting", pos:"v", ipa:"ˈweɪtɪŋ"}, {w:"for", pos:"prep", ipa:"fɔr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'client' (khách hàng).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"client", pos:"n", ipa:"ˈklaɪənt"} ] }
  ]},
  235: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'desk'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"desk", pos:"n", ipa:"dɛsk"} ] },
    { role: "V", note: "Động từ (verb) - 'needs', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"needs", pos:"v", ipa:"nidz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'more' + danh từ không đếm được 'space' (chỗ trống).", words: [ {w:"more", pos:"det", ipa:"mɔr"}, {w:"space", pos:"n", ipa:"speɪs"} ] }
  ]},
  236: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'signed', quá khứ của 'sign' (ký).", words: [ {w:"signed", pos:"v", ipa:"saɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'document' (tài liệu).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"document", pos:"n", ipa:"ˈdɑkjəmənt"} ] }
  ]},
  237: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Can' đứng đầu câu hỏi, dùng để xin phép.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'use' (dùng).", words: [ {w:"use", pos:"v", ipa:"juz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'computer'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"computer", pos:"n", ipa:"kəmˈpjutər"} ] }
  ]},
  238: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'meeting'.", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] },
    { role: "V", note: "Động từ (verb) - 'starts', hiện tại đơn chỉ lịch trình, thêm -s vì ngôi thứ ba số ít.", words: [ {w:"starts", pos:"v", ipa:"stɑrts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ giờ, 'at' + số từ 'nine' (lúc chín giờ).", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"nine", pos:"n", ipa:"naɪn"} ] }
  ]},
  239: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn; chủ ngữ 'you' được ẩn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'open' trong câu mệnh lệnh.", words: [ {w:"open", pos:"v", ipa:"ˈoʊpən"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'email'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"email", pos:"n", ipa:"ˈiˌmeɪl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now'.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  240: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'checked', quá khứ của 'check'.", words: [ {w:"checked", pos:"v", ipa:"tʃɛkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'detail' (chi tiết).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"detail", pos:"n", ipa:"dɪˈteɪl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'carefully' (cẩn thận).", words: [ {w:"carefully", pos:"adv", ipa:"ˈkɛrfəli"} ] }
  ]},
  241: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'writing' (V-ing) của 'write'.", words: [ {w:"writing", pos:"v", ipa:"ˈraɪtɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'notes'.", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"notes", pos:"n", ipa:"noʊts"} ] }
  ]},
  242: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', quá khứ của 'solve' (giải quyết).", words: [ {w:"solved", pos:"v", ipa:"sɑlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'network' (bổ nghĩa) + danh từ chính 'problem' (sự cố mạng).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"network", pos:"n", ipa:"ˈnɛtˌwɝk"}, {w:"problem", pos:"n", ipa:"ˈprɑbləm"} ] }
  ]},
  243: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'organizing' (V-ing) của 'organize' (sắp xếp).", words: [ {w:"organizing", pos:"v", ipa:"ˈɔrɡəˌnaɪzɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ 'office' (bổ nghĩa) + danh từ số nhiều 'supplies' (văn phòng phẩm).", words: [ {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"supplies", pos:"n", ipa:"səˈplaɪz"} ] }
  ]},
  244: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'works', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"works", pos:"v", ipa:"wɝks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'from' + danh từ 'home' (work from home = làm việc tại nhà).", words: [ {w:"from", pos:"prep", ipa:"frəm"}, {w:"home", pos:"n", ipa:"hoʊm"} ] }
  ]},
  245: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ nối (linking verb) - 'feels' (có cảm giác), thêm -s vì ngôi thứ ba số ít.", words: [ {w:"feels", pos:"v", ipa:"filz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ so sánh hơn, 'much' nhấn mạnh 'quieter' (yên tĩnh hơn nhiều).", words: [ {w:"much", pos:"adv", ipa:"mʌtʃ"}, {w:"quieter", pos:"adj", ipa:"ˈkwaɪətər"} ] }
  ]},
  246: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn; chủ ngữ 'you' được ẩn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'complete' (điền xong, hoàn thành) trong câu mệnh lệnh.", words: [ {w:"complete", pos:"v", ipa:"kəmˈplit"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'this' + danh từ chính 'form' (biểu mẫu).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"form", pos:"n", ipa:"fɔrm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thứ tự 'first' (trước tiên).", words: [ {w:"first", pos:"adv", ipa:"fɝst"} ] }
  ]},
  247: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'received', quá khứ của 'receive' (nhận được).", words: [ {w:"received", pos:"v", ipa:"rɪˈsivd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'email'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"email", pos:"n", ipa:"ˈiˌmeɪl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'yesterday', dấu hiệu thì quá khứ đơn.", words: [ {w:"yesterday", pos:"adv", ipa:"ˈjɛstərdeɪ"} ] }
  ]},
  248: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'thanked', quá khứ của 'thank' (cảm ơn).", words: [ {w:"thanked", pos:"v", ipa:"θæŋkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + danh từ chính 'team'.", words: [ {w:"our", pos:"det", ipa:"aʊr"}, {w:"team", pos:"n", ipa:"tim"} ] }
  ]},
  249: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'is copying', thì hiện tại tiếp diễn (am/is/are + V-ing) của 'copy' (sao chép).", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"copying", pos:"v", ipa:"ˈkɑpiɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'important' + danh từ số nhiều 'files'.", words: [ {w:"important", pos:"adj", ipa:"ɪmˈpɔrtənt"}, {w:"files", pos:"n", ipa:"faɪlz"} ] }
  ]},
  250: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'needs', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"needs", pos:"v", ipa:"nidz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'more' + danh từ 'training' (bổ nghĩa) + danh từ chính 'sessions' (buổi đào tạo).", words: [ {w:"more", pos:"det", ipa:"mɔr"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"sessions", pos:"n", ipa:"ˈsɛʃənz"} ] }
  ]},
  251: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'updating' (V-ing) của 'update' (cập nhật).", words: [ {w:"updating", pos:"v", ipa:"ʌpˈdeɪtɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ 'customer' (bổ nghĩa) + danh từ chính 'information' (thông tin khách hàng).", words: [ {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"information", pos:"n", ipa:"ˌɪnfərˈmeɪʃən"} ] }
  ]},
  252: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'scheduled', quá khứ của 'schedule' (lên lịch).", words: [ {w:"scheduled", pos:"v", ipa:"ˈskɛdʒuld"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ chính 'interview'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"} ] }
  ]},
  253: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'report'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] },
    { role: "V", note: "Động từ nối (linking verb) - 'looks' (trông có vẻ), thêm -s vì ngôi thứ ba số ít.", words: [ {w:"looks", pos:"v", ipa:"lʊks"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ so sánh hơn, 'much' nhấn mạnh 'better' (tốt hơn nhiều; better là so sánh hơn của good).", words: [ {w:"much", pos:"adv", ipa:"mʌtʃ"}, {w:"better", pos:"adj", ipa:"ˈbɛtər"} ] }
  ]},
  254: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Could' đứng đầu câu hỏi, nhờ vả lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'repeat' (nhắc lại).", words: [ {w:"repeat", pos:"v", ipa:"rɪˈpit"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ chỉ định 'that' (điều vừa nói).", words: [ {w:"that", pos:"pron", ipa:"ðæt"} ] }
  ]},
  255: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn; chủ ngữ 'you' được ẩn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'keep' (giữ) trong cấu trúc keep + O + tính từ.", words: [ {w:"keep", pos:"v", ipa:"kip"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'desk'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"desk", pos:"n", ipa:"dɛsk"} ] },
    { role: "C", note: "Bổ ngữ tân ngữ (object complement) - tính từ 'clean', mô tả trạng thái của tân ngữ 'desk'.", words: [ {w:"clean", pos:"adj", ipa:"klin"} ] }
  ]},
  256: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'finished', quá khứ của 'finish', ở đây không có tân ngữ.", words: [ {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + 'the' + danh từ 'deadline' (trước hạn chót).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"deadline", pos:"n", ipa:"ˈdɛdˌlaɪn"} ] }
  ]},
  257: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'organizing' (V-ing) của 'organize' (sắp xếp).", words: [ {w:"organizing", pos:"v", ipa:"ˈɔrɡəˌnaɪzɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'next' + sở hữu cách 'week's' (của tuần sau) + danh từ chính 'schedule'.", words: [ {w:"next", pos:"adj", ipa:"nɛkst"}, {w:"week's", pos:"n", ipa:"wiks"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] }
  ]},
  258: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'called', quá khứ của 'call' (gọi điện).", words: [ {w:"called", pos:"v", ipa:"kɔld"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' (trong lúc) + 'my' + danh từ 'break'.", words: [ {w:"during", pos:"prep", ipa:"ˈdʊrɪŋ"}, {w:"my", pos:"det", ipa:"maɪ"}, {w:"break", pos:"n", ipa:"breɪk"} ] }
  ]},
  259: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'shared', quá khứ của 'share' (chia sẻ, chia nhau).", words: [ {w:"shared", pos:"v", ipa:"ʃɛrd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ số nhiều 'responsibilities' (trách nhiệm).", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"responsibilities", pos:"n", ipa:"rɪˌspɑnsəˈbɪlətiz"} ] }
  ]},
  260: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'boss'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"boss", pos:"n", ipa:"bɔs"} ] },
    { role: "V", note: "Động từ (verb) - 'approved', quá khứ của 'approve' (phê duyệt).", words: [ {w:"approved", pos:"v", ipa:"əˈpruvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'vacation' (kỳ nghỉ).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"vacation", pos:"n", ipa:"veɪˈkeɪʃən"} ] }
  ]},
  261: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ nối (linking verb) - 'looked', quá khứ của 'look' (trông có vẻ).", words: [ {w:"looked", pos:"v", ipa:"lʊkt"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, 'very' nhấn mạnh tính từ 'pleased' (hài lòng).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"pleased", pos:"adj", ipa:"plizd"} ] }
  ]},
  262: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn; chủ ngữ 'you' được ẩn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'lock' (khóa) trong câu mệnh lệnh.", words: [ {w:"lock", pos:"v", ipa:"lɑk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'office' (bổ nghĩa) + danh từ chính 'door'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"door", pos:"n", ipa:"dɔr"} ] }
  ]},
  263: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'some' + tính từ 'helpful' + danh từ không đếm được 'advice' (lời khuyên).", words: [ {w:"some", pos:"det", ipa:"sʌm"}, {w:"helpful", pos:"adj", ipa:"ˈhɛlpfəl"}, {w:"advice", pos:"n", ipa:"ədˈvaɪs"} ] }
  ]},
  264: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'attending' (V-ing) của 'attend' (tham dự), không cần giới từ.", words: [ {w:"attending", pos:"v", ipa:"əˈtɛndɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ chính 'interview'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"} ] }
  ]},
  265: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'cleaned', quá khứ của 'clean' (lau dọn).", words: [ {w:"cleaned", pos:"v", ipa:"klind"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'table' (bàn họp).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"table", pos:"n", ipa:"ˈteɪbəl"} ] }
  ]},
  266: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'checking' (V-ing) của 'check'.", words: [ {w:"checking", pos:"v", ipa:"ˈtʃɛkɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'application' (đơn ứng tuyển).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"application", pos:"n", ipa:"ˌæpləˈkeɪʃən"} ] }
  ]},
  267: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'supervisor'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"supervisor", pos:"n", ipa:"ˈsupərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ của 'answer'.", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'question'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"question", pos:"n", ipa:"ˈkwɛstʃən"} ] }
  ]},
  268: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - 'closed', quá khứ của 'close' (đóng cửa), nội động từ.", words: [ {w:"closed", pos:"v", ipa:"kloʊzd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ chỉ thời gian, 'quite' (khá) bổ nghĩa cho 'late' (muộn).", words: [ {w:"quite", pos:"adv", ipa:"kwaɪt"}, {w:"late", pos:"adv", ipa:"leɪt"} ] }
  ]},
  269: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Can' đứng đầu câu hỏi, dùng để nhờ vả.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'update' (cập nhật).", words: [ {w:"update", pos:"v", ipa:"ʌpˈdeɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'this' + danh từ chính 'file'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"file", pos:"n", ipa:"faɪl"} ] }
  ]},
  270: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn; chủ ngữ 'you' được ẩn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'print' (in) trong câu mệnh lệnh.", words: [ {w:"print", pos:"v", ipa:"prɪnt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'one more' (thêm một) + danh từ chính 'copy' (bản).", words: [ {w:"one", pos:"det", ipa:"wʌn"}, {w:"more", pos:"det", ipa:"mɔr"}, {w:"copy", pos:"n", ipa:"ˈkɑpi"} ] }
  ]},
  271: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'sent', quá khứ bất quy tắc của 'send'.", words: [ {w:"sent", pos:"v", ipa:"sɛnt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ 'reminder' (bổ nghĩa) + danh từ chính 'email' (email nhắc nhở).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"reminder", pos:"n", ipa:"rɪˈmaɪndər"}, {w:"email", pos:"n", ipa:"ˈiˌmeɪl"} ] }
  ]},
  272: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'welcomed', quá khứ của 'welcome' (chào đón).", words: [ {w:"welcomed", pos:"v", ipa:"ˈwɛlkəmd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'customer'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"nu"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] }
  ]},
  273: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'arranged', quá khứ của 'arrange' (sắp xếp).", words: [ {w:"arranged", pos:"v", ipa:"əˈreɪndʒd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ số nhiều 'appointments' (cuộc hẹn).", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"appointments", pos:"n", ipa:"əˈpɔɪntmənts"} ] }
  ]},
  274: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'discussing' (V-ing) của 'discuss' (thảo luận).", words: [ {w:"discussing", pos:"v", ipa:"dɪˈskʌsɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'future' (tương lai) + danh từ số nhiều 'projects'.", words: [ {w:"future", pos:"adj", ipa:"ˈfjutʃər"}, {w:"projects", pos:"n", ipa:"ˈprɑdʒɛkts"} ] }
  ]},
  275: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'borrowed', quá khứ của 'borrow' (mượn).", words: [ {w:"borrowed", pos:"v", ipa:"ˈbɑroʊd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'charger' (bộ sạc).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"charger", pos:"n", ipa:"ˈtʃɑrdʒər"} ] }
  ]},
  276: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'printer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"} ] },
    { role: "V", note: "Động từ (verb) - 'stopped', quá khứ của 'stop'.", words: [ {w:"stopped", pos:"v", ipa:"stɑpt"} ] },
    { role: "O", note: "Tân ngữ (object) - danh động từ (gerund) 'working' (stop + V-ing = ngừng làm gì; stop working = ngừng hoạt động).", words: [ {w:"working", pos:"v", ipa:"ˈwɝkɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'suddenly' (đột ngột).", words: [ {w:"suddenly", pos:"adv", ipa:"ˈsʌdənli"} ] }
  ]},
  277: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn; chủ ngữ 'you' được ẩn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'answer' (trả lời) trong câu mệnh lệnh.", words: [ {w:"answer", pos:"v", ipa:"ˈænsər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh từ 'noon' (trước buổi trưa).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"noon", pos:"n", ipa:"nun"} ] }
  ]},
  278: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'found', quá khứ bất quy tắc của 'find' (tìm thấy).", words: [ {w:"found", pos:"v", ipa:"faʊnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'missing' (bị thất lạc) + danh từ chính 'folder'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"missing", pos:"adj", ipa:"ˈmɪsɪŋ"}, {w:"folder", pos:"n", ipa:"ˈfoʊldər"} ] }
  ]},
  279: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'sending' (V-ing) của 'send'.", words: [ {w:"sending", pos:"v", ipa:"ˈsɛndɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'weekly' (hằng tuần) + danh từ số nhiều 'updates' (bản cập nhật).", words: [ {w:"weekly", pos:"adj", ipa:"ˈwikli"}, {w:"updates", pos:"n", ipa:"ʌpˈdeɪts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now'.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  280: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'checked', quá khứ của 'check'.", words: [ {w:"checked", pos:"v", ipa:"tʃɛkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'office' (bổ nghĩa) + danh từ chính 'calendar' (lịch).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"calendar", pos:"n", ipa:"ˈkæləndər"} ] }
  ]},
  281: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'more' + danh từ 'meeting' (bổ nghĩa) + danh từ số nhiều 'chairs'.", words: [ {w:"more", pos:"det", ipa:"mɔr"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"chairs", pos:"n", ipa:"tʃɛrz"} ] }
  ]},
  282: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'appreciated', quá khứ của 'appreciate' (đánh giá cao, trân trọng).", words: [ {w:"appreciated", pos:"v", ipa:"əˈpriʃiˌeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'effort' (nỗ lực).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"effort", pos:"n", ipa:"ˈɛfərt"} ] }
  ]},
  283: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'arrived', quá khứ của 'arrive' (đến nơi).", words: [ {w:"arrived", pos:"v", ipa:"əˈraɪvd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'exactly' nhấn mạnh 'on time' (đúng giờ).", words: [ {w:"exactly", pos:"adv", ipa:"ɪɡˈzæktli"}, {w:"on", pos:"prep", ipa:"ɑn"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  284: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn; chủ ngữ 'you' được ẩn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'remember' (nhớ) trong câu mệnh lệnh.", words: [ {w:"remember", pos:"v", ipa:"rɪˈmɛmbər"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' + danh từ chính 'meeting'.", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] }
  ]},
  285: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot', quá khứ bất quy tắc của 'forget'.", words: [ {w:"forgot", pos:"v", ipa:"fərˈɡɑt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'lunch' (bổ nghĩa) + danh từ chính 'break' (giờ nghỉ trưa).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"lunch", pos:"n", ipa:"lʌntʃ"}, {w:"break", pos:"n", ipa:"breɪk"} ] }
  ]},
  286: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'shared', quá khứ của 'share' (chia sẻ).", words: [ {w:"shared", pos:"v", ipa:"ʃɛrd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'useful' + danh từ 'meeting' (bổ nghĩa) + danh từ số nhiều 'tips' (mẹo).", words: [ {w:"useful", pos:"adj", ipa:"ˈjusfəl"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"tips", pos:"n", ipa:"tɪps"} ] }
  ]},
  287: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'printed', quá khứ của 'print'.", words: [ {w:"printed", pos:"v", ipa:"ˈprɪntɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'page'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"page", pos:"n", ipa:"peɪdʒ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'successfully' (thành công).", words: [ {w:"successfully", pos:"adv", ipa:"səkˈsɛsfəli"} ] }
  ]},
  288: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'finishing' (V-ing) của 'finish'.", words: [ {w:"finishing", pos:"v", ipa:"ˈfɪnɪʃɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ chính 'work'.", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"work", pos:"n", ipa:"wɝk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'together' (cùng nhau).", words: [ {w:"together", pos:"adv", ipa:"təˈɡɛðər"} ] }
  ]},
  289: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'team'.", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"team", pos:"n", ipa:"tim"} ] },
    { role: "V", note: "Động từ (verb) - 'deserves' (xứng đáng), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"deserves", pos:"v", ipa:"dɪˈzɝvz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'break' (một kỳ nghỉ ngơi).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"break", pos:"n", ipa:"breɪk"} ] }
  ]},
  290: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ nối (linking verb) - 'looks' (trông có vẻ), thêm -s vì ngôi thứ ba số ít.", words: [ {w:"looks", pos:"v", ipa:"lʊks"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ so sánh hơn, 'more' + tính từ 'organized' (ngăn nắp hơn).", words: [ {w:"more", pos:"adv", ipa:"mɔr"}, {w:"organized", pos:"adj", ipa:"ˈɔrɡəˌnaɪzd"} ] }
  ]},
  291: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Could' đứng đầu câu hỏi, nhờ vả lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'bring' (mang theo).", words: [ {w:"bring", pos:"v", ipa:"brɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'notebook' (sổ tay).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"notebook", pos:"n", ipa:"ˈnoʊtˌbʊk"} ] }
  ]},
  292: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn; chủ ngữ 'you' được ẩn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'update' (cập nhật) trong câu mệnh lệnh.", words: [ {w:"update", pos:"v", ipa:"ʌpˈdeɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'schedule' (lịch trình).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'soon' (sớm).", words: [ {w:"soon", pos:"adv", ipa:"sun"} ] }
  ]},
  293: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', quá khứ của 'review' (xem xét).", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjud"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ 'customer' (bổ nghĩa) + danh từ số ít 'message'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"message", pos:"n", ipa:"ˈmɛsɪdʒ"} ] }
  ]},
  294: { parts: [
    { role: "X", note: "Khác - 'Please' làm câu mệnh lệnh lịch sự hơn; chủ ngữ 'you' được ẩn.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'finish' trong câu mệnh lệnh.", words: [ {w:"finish", pos:"v", ipa:"ˈfɪnɪʃ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'this' + danh từ chính 'report'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  295: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; thì hiện tại tiếp diễn (ở đây chỉ kế hoạch sắp tới).", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'moving' (V-ing) của 'move' (chuyển đi).", words: [ {w:"moving", pos:"v", ipa:"ˈmuvɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ hướng, 'to' + 'another' + danh từ 'office' (chuyển sang văn phòng khác).", words: [ {w:"to", pos:"prep", ipa:"tə"}, {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] }
  ]},
  296: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ của 'answer'.", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'interview' (ở đây: các câu hỏi phỏng vấn).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'confidently' (tự tin).", words: [ {w:"confidently", pos:"adv", ipa:"ˈkɑnfədəntli"} ] }
  ]},
  297: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'opened', quá khứ của 'open' (open the meeting = khai mạc cuộc họp).", words: [ {w:"opened", pos:"v", ipa:"ˈoʊpənd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'meeting'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'early'.", words: [ {w:"early", pos:"adv", ipa:"ˈɝli"} ] }
  ]},
  298: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'needs', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"needs", pos:"v", ipa:"nidz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'this' + danh từ chính 'document'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"document", pos:"n", ipa:"ˈdɑkjəmənt"} ] }
  ]},
  299: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'accepted', quá khứ của 'accept' (chấp nhận).", words: [ {w:"accepted", pos:"v", ipa:"ækˈsɛptɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + danh từ chính 'offer' (lời đề nghị, báo giá).", words: [ {w:"our", pos:"det", ipa:"aʊr"}, {w:"offer", pos:"n", ipa:"ˈɔfər"} ] }
  ]},
  300: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ 'Can' đứng đầu câu hỏi, dùng để nhờ vả.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ nguyên mẫu 'explain' (giải thích).", words: [ {w:"explain", pos:"v", ipa:"ɪkˈspleɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'this' + danh từ chính 'schedule'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] }
  ]},
  301: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'Our' + danh từ chính 'team'.", words: [ {w:"Our", pos:"det", ipa:"ˈaʊər"}, {w:"team", pos:"n", ipa:"tiːm"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', thì quá khứ đơn của 'solve' (giải quyết).", words: [ {w:"solved", pos:"v", ipa:"sɑlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (thêm một ... nữa) + danh từ chính 'issue'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"issue", pos:"n", ipa:"ˈɪʃu"} ] }
  ]},
  302: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'wait', động từ nguyên mẫu trong câu mệnh lệnh (không có chủ ngữ).", words: [ {w:"wait", pos:"v", ipa:"weɪt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, giới từ 'outside' (bên ngoài) + cụm danh từ 'the office'.", words: [ {w:"outside", pos:"prep", ipa:"ˌaʊtˈsaɪd"}, {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] }
  ]},
  303: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', thì quá khứ đơn của 'update' (cập nhật).", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' (mọi) + danh từ số ít 'contact'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"contact", pos:"n", ipa:"ˈkɑnˌtækt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  304: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; 'is + checking' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - 'checking' (V-ing) của 'check', thì hiện tại tiếp diễn.", words: [ {w:"checking", pos:"v", ipa:"ˈtʃɛkɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' (của ngày mai) + danh từ chính số nhiều 'appointments'.", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"appointments", pos:"n", ipa:"əˈpɔɪntmənts"} ] }
  ]},
  305: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'returned', thì quá khứ đơn của 'return' (trả lại).", words: [ {w:"returned", pos:"v", ipa:"rɪˈtɝnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'office' (bổ nghĩa) + danh từ chính số nhiều 'keys'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"keys", pos:"n", ipa:"kiːz"} ] }
  ]},
  306: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"niːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'more' (thêm) + danh từ 'desk' (bổ nghĩa) + danh từ chính 'space'.", words: [ {w:"more", pos:"det", ipa:"mɔr"}, {w:"desk", pos:"n", ipa:"dɛsk"}, {w:"space", pos:"n", ipa:"speɪs"} ] }
  ]},
  307: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'printer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"} ] },
    { role: "V", note: "Động từ (verb) - 'printed', thì quá khứ đơn của 'print'.", words: [ {w:"printed", pos:"v", ipa:"ˈprɪntɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everything' (mọi thứ).", words: [ {w:"everything", pos:"pron", ipa:"ˈɛvriˌθɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'correctly' (chính xác).", words: [ {w:"correctly", pos:"adv", ipa:"kəˈrɛktli"} ] }
  ]},
  308: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ khuyết thiếu 'Could' đứng đầu câu hỏi, dùng để nhờ lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - 'join' (tham gia), động từ nguyên mẫu sau 'Could'.", words: [ {w:"join", pos:"v", ipa:"dʒɔɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + danh từ chính 'meeting'.", words: [ {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  309: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker' (đồng nghiệp).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'shared', thì quá khứ đơn của 'share' (chia sẻ).", words: [ {w:"shared", pos:"v", ipa:"ʃɛrd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'useful' (hữu ích) + danh từ chính số nhiều 'notes'.", words: [ {w:"useful", pos:"adj", ipa:"ˈjuːsfəl"}, {w:"notes", pos:"n", ipa:"noʊts"} ] }
  ]},
  310: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'interview'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"} ] },
    { role: "V", note: "Động từ (verb) - 'lasted', thì quá khứ đơn của 'last' (kéo dài).", words: [ {w:"lasted", pos:"v", ipa:"ˈlæstɪd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ khoảng thời gian, số từ 'thirty' + danh từ 'minutes'.", words: [ {w:"thirty", pos:"det", ipa:"ˈθɝti"}, {w:"minutes", pos:"n", ipa:"ˈmɪnəts"} ] }
  ]},
  311: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'complete' (hoàn thành), động từ nguyên mẫu trong câu mệnh lệnh.", words: [ {w:"complete", pos:"v", ipa:"kəmˈpliːt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'training' (khóa đào tạo).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'first' (trước tiên).", words: [ {w:"first", pos:"adv", ipa:"fɝst"} ] }
  ]},
  312: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"niːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'invitation' (thư mời họp).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"invitation", pos:"n", ipa:"ˌɪnvəˈteɪʃən"} ] }
  ]},
  313: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', thì quá khứ đơn của 'answer' (trả lời).", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'email'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"email", pos:"n", ipa:"ˈiːˌmeɪl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'quickly' (nhanh chóng).", words: [ {w:"quickly", pos:"adv", ipa:"ˈkwɪkli"} ] }
  ]},
  314: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - trợ động từ 'is' + V-ing 'cleaning', thì hiện tại tiếp diễn.", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"cleaning", pos:"v", ipa:"ˈkliːnɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'his' + danh từ chính 'desk'.", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"desk", pos:"n", ipa:"dɛsk"} ] }
  ]},
  315: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; 'are + discussing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'discussing' (V-ing) của 'discuss' (thảo luận), thì hiện tại tiếp diễn.", words: [ {w:"discussing", pos:"v", ipa:"dɪˈskʌsɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ 'customer' (bổ nghĩa) + danh từ chính 'feedback' (phản hồi, không đếm được).", words: [ {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"feedback", pos:"n", ipa:"ˈfiːdˌbæk"} ] }
  ]},
  316: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'boss'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"boss", pos:"n", ipa:"bɔs"} ] },
    { role: "V", note: "Động từ (verb) - 'canceled', thì quá khứ đơn của 'cancel' (hủy).", words: [ {w:"canceled", pos:"v", ipa:"ˈkænsəld"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' + danh từ chính 'appointment' (cuộc hẹn).", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"appointment", pos:"n", ipa:"əˈpɔɪntmənt"} ] }
  ]},
  317: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - 'has', dạng của 'have' với ngôi thứ ba số ít.", words: [ {w:"has", pos:"v", ipa:"hæz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'free' (miễn phí) + danh từ chính 'coffee'.", words: [ {w:"free", pos:"adj", ipa:"friː"}, {w:"coffee", pos:"n", ipa:"ˈkɔfi"} ] }
  ]},
  318: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ khuyết thiếu 'Can' đứng đầu câu hỏi, hỏi khả năng/xin phép.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'we'.", words: [ {w:"we", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'change' (thay đổi), động từ nguyên mẫu sau 'Can'.", words: [ {w:"change", pos:"v", ipa:"tʃeɪndʒ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'schedule' (lịch).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] }
  ]},
  319: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', thì quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + tính từ 'important' + danh từ chính 'task'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"important", pos:"adj", ipa:"ɪmˈpɔrtənt"}, {w:"task", pos:"n", ipa:"tæsk"} ] }
  ]},
  320: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'supervisor' (người giám sát).", words: [ {w:"Our", pos:"det", ipa:"ˈaʊər"}, {w:"supervisor", pos:"n", ipa:"ˈsuːpərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'welcomed', thì quá khứ đơn của 'welcome' (chào đón).", words: [ {w:"welcomed", pos:"v", ipa:"ˈwɛlkəmd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'new' + danh từ chính số nhiều 'interns' (thực tập sinh).", words: [ {w:"new", pos:"adj", ipa:"nuː"}, {w:"interns", pos:"n", ipa:"ˈɪnˌtɝnz"} ] }
  ]},
  321: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'check' (kiểm tra), động từ nguyên mẫu trong câu mệnh lệnh.", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ 'internet' (bổ nghĩa) + danh từ chính 'connection' (kết nối).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"internet", pos:"n", ipa:"ˈɪntərˌnɛt"}, {w:"connection", pos:"n", ipa:"kəˈnɛkʃən"} ] }
  ]},
  322: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot', quá khứ đơn bất quy tắc của 'forget' (quên).", words: [ {w:"forgot", pos:"v", ipa:"fərˈɡɑt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'notebook' (sổ ghi chép).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"notebook", pos:"n", ipa:"ˈnoʊtˌbʊk"} ] }
  ]},
  323: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; 'is + preparing' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - 'preparing' (V-ing) của 'prepare' (chuẩn bị).", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'presentation' (bổ nghĩa) + danh từ chính số nhiều 'slides' (trang trình chiếu).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"presentation", pos:"n", ipa:"ˌprɛzənˈteɪʃən"}, {w:"slides", pos:"n", ipa:"slaɪdz"} ] }
  ]},
  324: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'closed', thì quá khứ đơn của 'close' (đóng).", words: [ {w:"closed", pos:"v", ipa:"kloʊzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'his' + danh từ 'email' (bổ nghĩa) + danh từ chính 'program'.", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"email", pos:"n", ipa:"ˈiːˌmeɪl"}, {w:"program", pos:"n", ipa:"ˈproʊɡræm"} ] }
  ]},
  325: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'have', thì hiện tại đơn.", words: [ {w:"have", pos:"v", ipa:"hæv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ 'phone' (bổ nghĩa) + danh từ chính 'meeting' (phone meeting = họp qua điện thoại).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"phone", pos:"n", ipa:"foʊn"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  326: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'receptionist' (lễ tân).", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"receptionist", pos:"n", ipa:"rɪˈsɛpʃənɪst"} ] },
    { role: "V", note: "Động từ (verb) - 'called', thì quá khứ đơn của 'call' (gọi điện).", words: [ {w:"called", pos:"v", ipa:"kɔld"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'manager'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] }
  ]},
  327: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'reply' (trả lời), động từ nguyên mẫu trong câu mệnh lệnh.", words: [ {w:"reply", pos:"v", ipa:"rɪˈplaɪ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời hạn, 'before' + số từ 'five' (năm giờ).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"five", pos:"n", ipa:"faɪv"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  328: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"niːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'some' (một chút) + tính từ 'quiet' (yên tĩnh) + danh từ chính 'time'.", words: [ {w:"some", pos:"det", ipa:"sʌm"}, {w:"quiet", pos:"adj", ipa:"ˈkwaɪət"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  329: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', thì quá khứ đơn của 'solve' (giải quyết).", words: [ {w:"solved", pos:"v", ipa:"sɑlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'login' (đăng nhập, bổ nghĩa) + danh từ chính 'problem'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"login", pos:"n", ipa:"ˈlɔɡˌɪn"}, {w:"problem", pos:"n", ipa:"ˈprɑbləm"} ] }
  ]},
  330: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - trợ động từ 'is' + V-ing 'reviewing' (xem lại), thì hiện tại tiếp diễn.", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"reviewing", pos:"v", ipa:"rɪˈvjuːɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' (của hôm nay) + danh từ chính số nhiều 'orders' (đơn hàng).", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"orders", pos:"n", ipa:"ˈɔrdərz"} ] }
  ]},
  331: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; 'are + waiting' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'waiting' (V-ing) + giới từ 'for' (wait for sth = chờ cái gì).", words: [ {w:"waiting", pos:"v", ipa:"ˈweɪtɪŋ"}, {w:"for", pos:"prep", ipa:"fɔr"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'approval' (sự phê duyệt).", words: [ {w:"approval", pos:"n", ipa:"əˈpruːvəl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now', hay đi với thì tiếp diễn.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  332: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'desk'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"desk", pos:"n", ipa:"dɛsk"} ] },
    { role: "V", note: "Động từ (verb) - 'has', dạng của 'have' với ngôi thứ ba số ít.", words: [ {w:"has", pos:"v", ipa:"hæz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, số từ 'two' + danh từ chính số nhiều 'monitors' (màn hình).", words: [ {w:"two", pos:"det", ipa:"tuː"}, {w:"monitors", pos:"n", ipa:"ˈmɑnətərz"} ] }
  ]},
  333: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'requested', thì quá khứ đơn của 'request' (yêu cầu).", words: [ {w:"requested", pos:"v", ipa:"rɪˈkwɛstɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ chính 'meeting'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  334: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ khuyết thiếu 'Can' đứng đầu câu hỏi, dùng để xin phép.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'answer' (nghe/trả lời), động từ nguyên mẫu sau 'Can'.", words: [ {w:"answer", pos:"v", ipa:"ˈænsər"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định 'this' + danh từ chính 'call' (answer a call = nghe máy).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"call", pos:"n", ipa:"kɔl"} ] }
  ]},
  335: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'meeting'.", words: [ {w:"Our", pos:"det", ipa:"ˈaʊər"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] },
    { role: "V", note: "Động từ (verb) - 'became', quá khứ bất quy tắc của 'become' (trở nên), động từ nối.", words: [ {w:"became", pos:"v", ipa:"bɪˈkeɪm"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, 'very' + tính từ chính 'productive' (hiệu quả).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"productive", pos:"adj", ipa:"prəˈdʌktɪv"} ] }
  ]},
  336: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'send' (gửi), động từ nguyên mẫu trong câu mệnh lệnh.", words: [ {w:"send", pos:"v", ipa:"sɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'updated' (đã được cập nhật, phân từ quá khứ) + danh từ chính 'file'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"updated", pos:"adj", ipa:"ʌpˈdeɪtɪd"}, {w:"file", pos:"n", ipa:"faɪl"} ] }
  ]},
  337: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'checked', thì quá khứ đơn của 'check'.", words: [ {w:"checked", pos:"v", ipa:"tʃɛkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ số ít 'email'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"email", pos:"n", ipa:"ˈiːˌmeɪl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ số lần 'twice' (hai lần).", words: [ {w:"twice", pos:"adv", ipa:"twaɪs"} ] }
  ]},
  338: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; 'is + ordering' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - 'ordering' (V-ing) của 'order' (đặt hàng).", words: [ {w:"ordering", pos:"v", ipa:"ˈɔrdərɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'more' (thêm) + danh từ 'office' (bổ nghĩa) + danh từ chính số nhiều 'supplies' (đồ dùng).", words: [ {w:"more", pos:"det", ipa:"mɔr"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"supplies", pos:"n", ipa:"səˈplaɪz"} ] }
  ]},
  339: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'received', thì quá khứ đơn của 'receive' (nhận).", words: [ {w:"received", pos:"v", ipa:"rɪˈsiːvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'good' + danh từ 'interview' (bổ nghĩa) + danh từ chính 'feedback'.", words: [ {w:"good", pos:"adj", ipa:"ɡʊd"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"}, {w:"feedback", pos:"n", ipa:"ˈfiːdˌbæk"} ] }
  ]},
  340: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; 'are + preparing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'preparing' (V-ing) của 'prepare' (chuẩn bị).", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'monthly' (hằng tháng) + danh từ chính số nhiều 'reports'.", words: [ {w:"monthly", pos:"adj", ipa:"ˈmʌnθli"}, {w:"reports", pos:"n", ipa:"rɪˈpɔrts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'together' (cùng nhau).", words: [ {w:"together", pos:"adv", ipa:"təˈɡɛðər"} ] }
  ]},
  341: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'fixed', thì quá khứ đơn của 'fix' (sửa).", words: [ {w:"fixed", pos:"v", ipa:"fɪkst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'computer'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"computer", pos:"n", ipa:"kəmˈpjuːtər"} ] }
  ]},
  342: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - 'became', quá khứ bất quy tắc của 'become' (trở nên), động từ nối.", words: [ {w:"became", pos:"v", ipa:"bɪˈkeɪm"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, 'very' + tính từ chính 'busy'.", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"busy", pos:"adj", ipa:"ˈbɪzi"} ] }
  ]},
  343: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'keep' (giữ), động từ nguyên mẫu trong câu mệnh lệnh; cấu trúc keep + O + adj.", words: [ {w:"keep", pos:"v", ipa:"kiːp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'this' + danh từ chính 'information' (không đếm được).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"information", pos:"n", ipa:"ˌɪnfərˈmeɪʃən"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'private' (riêng tư), bổ ngữ cho tân ngữ (keep sth private = giữ kín).", words: [ {w:"private", pos:"adj", ipa:"ˈpraɪvət"} ] }
  ]},
  344: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', thì quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + tính từ 'assigned' (được giao, phân từ quá khứ) + danh từ chính 'task'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"assigned", pos:"adj", ipa:"əˈsaɪnd"}, {w:"task", pos:"n", ipa:"tæsk"} ] }
  ]},
  345: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'asked' (quá khứ của 'ask') + giới từ 'for' (ask for sth = xin, hỏi cái gì).", words: [ {w:"asked", pos:"v", ipa:"æskt"}, {w:"for", pos:"prep", ipa:"fər"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'directions' (chỉ đường; ask for directions = hỏi đường).", words: [ {w:"directions", pos:"n", ipa:"dəˈrɛkʃənz"} ] }
  ]},
  346: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - trợ động từ 'is' + V-ing 'answering', thì hiện tại tiếp diễn.", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"answering", pos:"v", ipa:"ˈænsərɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ 'phone' (bổ nghĩa) + danh từ chính số nhiều 'calls'.", words: [ {w:"phone", pos:"n", ipa:"foʊn"}, {w:"calls", pos:"n", ipa:"kɔlz"} ] }
  ]},
  347: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', thì quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ 'training' (bổ nghĩa) + danh từ chính 'session' (buổi).", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"session", pos:"n", ipa:"ˈsɛʃən"} ] }
  ]},
  348: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; 'are + updating' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'updating' (V-ing) của 'update' (cập nhật).", words: [ {w:"updating", pos:"v", ipa:"ʌpˈdeɪtɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'contact' (bổ nghĩa) + danh từ chính 'list'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"contact", pos:"n", ipa:"ˈkɑnˌtækt"}, {w:"list", pos:"n", ipa:"lɪst"} ] }
  ]},
  349: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'praised', thì quá khứ đơn của 'praise' (khen ngợi).", words: [ {w:"praised", pos:"v", ipa:"preɪzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + danh từ chính 'teamwork' (làm việc nhóm).", words: [ {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"teamwork", pos:"n", ipa:"ˈtiːmˌwɝk"} ] }
  ]},
  350: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'report'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] },
    { role: "V", note: "Động từ (verb) - 'needs', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"needs", pos:"v", ipa:"niːdz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, số từ 'one' + danh từ chính 'correction' (chỗ sửa).", words: [ {w:"one", pos:"det", ipa:"wʌn"}, {w:"correction", pos:"n", ipa:"kəˈrɛkʃən"} ] }
  ]},
  351: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ khuyết thiếu 'Could' đứng đầu câu hỏi, dùng để nhờ lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - 'open' (mở), động từ nguyên mẫu sau 'Could'.", words: [ {w:"open", pos:"v", ipa:"ˈoʊpən"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'this' + danh từ chính 'attachment' (tệp đính kèm).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"attachment", pos:"n", ipa:"əˈtætʃmənt"} ] }
  ]},
  352: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'write' (viết), động từ nguyên mẫu trong câu mệnh lệnh.", words: [ {w:"write", pos:"v", ipa:"raɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ 'meeting' (bổ nghĩa) + danh từ chính số nhiều 'notes' (biên bản/ghi chú).", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"notes", pos:"n", ipa:"noʊts"} ] }
  ]},
  353: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'received', thì quá khứ đơn của 'receive' (nhận).", words: [ {w:"received", pos:"v", ipa:"rɪˈsiːvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ 'job' (bổ nghĩa) + danh từ chính 'offer' (job offer = lời mời làm việc).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"job", pos:"n", ipa:"dʒɑb"}, {w:"offer", pos:"n", ipa:"ˈɔfər"} ] }
  ]},
  354: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; 'is + calling' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - 'calling' (V-ing) của 'call' (gọi điện).", words: [ {w:"calling", pos:"v", ipa:"ˈkɔlɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'customer'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now', hay đi với thì tiếp diễn.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  355: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'checked', thì quá khứ đơn của 'check'.", words: [ {w:"checked", pos:"v", ipa:"tʃɛkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'office' (bổ nghĩa) + danh từ chính 'mailbox' (hộp thư).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"mailbox", pos:"n", ipa:"ˈmeɪlˌbɑks"} ] }
  ]},
  356: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', thì quá khứ đơn của 'solve' (giải quyết).", words: [ {w:"solved", pos:"v", ipa:"sɑlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'printer' (bổ nghĩa) + danh từ chính 'issue' (sự cố).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"}, {w:"issue", pos:"n", ipa:"ˈɪʃuː"} ] }
  ]},
  357: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'boss'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"boss", pos:"n", ipa:"bɔs"} ] },
    { role: "V", note: "Động từ (verb) - 'asked', thì quá khứ đơn của 'ask' (hỏi).", words: [ {w:"asked", pos:"v", ipa:"æskt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'simple' (đơn giản) + danh từ chính số nhiều 'questions'.", words: [ {w:"simple", pos:"adj", ipa:"ˈsɪmpəl"}, {w:"questions", pos:"n", ipa:"ˈkwɛstʃənz"} ] }
  ]},
  358: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - 'stayed', quá khứ đơn của 'stay', động từ nối (stay + adj = vẫn ở trạng thái).", words: [ {w:"stayed", pos:"v", ipa:"steɪd"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'open' (mở cửa), mô tả trạng thái của chủ ngữ.", words: [ {w:"open", pos:"adj", ipa:"ˈoʊpən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ so sánh hơn 'longer' (lâu hơn) của 'long'.", words: [ {w:"longer", pos:"adv", ipa:"ˈlɔŋɡər"} ] }
  ]},
  359: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ khuyết thiếu 'Can' đứng đầu câu hỏi, dùng để nhờ.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - 'reserve' (đặt trước), động từ nguyên mẫu sau 'Can'.", words: [ {w:"reserve", pos:"v", ipa:"rɪˈzɝv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'this' + danh từ chính 'room'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"room", pos:"n", ipa:"ruːm"} ] }
  ]},
  360: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'review' (xem xét), động từ nguyên mẫu trong câu mệnh lệnh.", words: [ {w:"review", pos:"v", ipa:"rɪˈvjuː"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định số nhiều 'these' + danh từ chính 'applications' (hồ sơ ứng tuyển).", words: [ {w:"these", pos:"det", ipa:"ðiːz"}, {w:"applications", pos:"n", ipa:"ˌæpləˈkeɪʃənz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'carefully' (cẩn thận).", words: [ {w:"carefully", pos:"adv", ipa:"ˈkɛrfəli"} ] }
  ]},
  361: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"niːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ 'work' (bổ nghĩa) + danh từ chính 'notebook'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"work", pos:"n", ipa:"wɝk"}, {w:"notebook", pos:"n", ipa:"ˈnoʊtˌbʊk"} ] }
  ]},
  362: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; 'is + scheduling' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - 'scheduling' (V-ing) của 'schedule' (lên lịch).", words: [ {w:"scheduling", pos:"v", ipa:"ˈskɛdʒuːlɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'next' + sở hữu cách 'month's' (của tháng sau) + danh từ chính 'training'.", words: [ {w:"next", pos:"adj", ipa:"nɛkst"}, {w:"month's", pos:"n", ipa:"mʌnθs"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"} ] }
  ]},
  363: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'sent', quá khứ bất quy tắc của 'send' (gửi).", words: [ {w:"sent", pos:"v", ipa:"sɛnt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'final' (cuối cùng) + danh từ chính 'version' (phiên bản).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"final", pos:"adj", ipa:"ˈfaɪnəl"}, {w:"version", pos:"n", ipa:"ˈvɝʒən"} ] }
  ]},
  364: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; 'are + checking' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'checking' (V-ing) của 'check'.", words: [ {w:"checking", pos:"v", ipa:"ˈtʃɛkɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ 'office' (bổ nghĩa) + danh từ chính số nhiều 'expenses' (chi phí).", words: [ {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"expenses", pos:"n", ipa:"ɪkˈspɛnsɪz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  365: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'explained', thì quá khứ đơn của 'explain' (giải thích).", words: [ {w:"explained", pos:"v", ipa:"ɪkˈspleɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everything' (mọi thứ).", words: [ {w:"everything", pos:"pron", ipa:"ˈɛvriˌθɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'patiently' (kiên nhẫn).", words: [ {w:"patiently", pos:"adv", ipa:"ˈpeɪʃəntli"} ] }
  ]},
  366: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'confirmed', thì quá khứ đơn của 'confirm' (xác nhận).", words: [ {w:"confirmed", pos:"v", ipa:"kənˈfɝmd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ chính 'appointment'.", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"appointment", pos:"n", ipa:"əˈpɔɪntmənt"} ] }
  ]},
  367: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'clean' (lau, dọn), động từ nguyên mẫu trong câu mệnh lệnh.", words: [ {w:"clean", pos:"v", ipa:"kliːn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'table' (bàn họp).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"table", pos:"n", ipa:"ˈteɪbəl"} ] }
  ]},
  368: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot', quá khứ bất quy tắc của 'forget' (quên).", words: [ {w:"forgot", pos:"v", ipa:"fərˈɡɑt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'office' (bổ nghĩa) + danh từ chính 'address' (địa chỉ).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"address", pos:"n", ipa:"əˈdrɛs"} ] }
  ]},
  369: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'organized', thì quá khứ đơn của 'organize' (sắp xếp).", words: [ {w:"organized", pos:"v", ipa:"ˈɔrɡəˌnaɪzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ 'project' (bổ nghĩa) + danh từ chính 'file'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"}, {w:"file", pos:"n", ipa:"faɪl"} ] }
  ]},
  370: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - trợ động từ 'is' + V-ing 'greeting' (chào hỏi), thì hiện tại tiếp diễn.", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"greeting", pos:"v", ipa:"ˈɡriːtɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + danh từ chính số nhiều 'visitors' (khách đến thăm).", words: [ {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"visitors", pos:"n", ipa:"ˈvɪzətərz"} ] }
  ]},
  371: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"niːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ 'office' (bổ nghĩa) + danh từ chính 'phone'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"phone", pos:"n", ipa:"foʊn"} ] }
  ]},
  372: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'supervisor'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"supervisor", pos:"n", ipa:"ˈsuːpərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'changed', thì quá khứ đơn của 'change' (thay đổi).", words: [ {w:"changed", pos:"v", ipa:"tʃeɪndʒd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ chính 'schedule'.", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] }
  ]},
  373: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'interview'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"} ] },
    { role: "V", note: "Động từ (verb) - 'felt', quá khứ bất quy tắc của 'feel', động từ nối (feel + adj = có cảm giác).", words: [ {w:"felt", pos:"v", ipa:"fɛlt"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, 'very' + tính từ chính 'comfortable' (thoải mái).", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"comfortable", pos:"adj", ipa:"ˈkʌmfərtəbəl"} ] }
  ]},
  374: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ khuyết thiếu 'Can' đứng đầu câu hỏi, dùng để nhờ.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - 'copy' (sao chép), động từ nguyên mẫu sau 'Can'.", words: [ {w:"copy", pos:"v", ipa:"ˈkɑpi"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'this' + danh từ chính 'report'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] }
  ]},
  375: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'close' (đóng), động từ nguyên mẫu trong câu mệnh lệnh.", words: [ {w:"close", pos:"v", ipa:"kloʊz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ 'office' (bổ nghĩa) + danh từ chính 'window'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"window", pos:"n", ipa:"ˈwɪndoʊ"} ] }
  ]},
  376: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', thì quá khứ đơn của 'answer' (trả lời).", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'manager'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'honestly' (thành thật).", words: [ {w:"honestly", pos:"adv", ipa:"ˈɑnɪstli"} ] }
  ]},
  377: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; 'is + updating' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - 'updating' (V-ing) của 'update' (cập nhật).", words: [ {w:"updating", pos:"v", ipa:"ʌpˈdeɪtɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'employee' (bổ nghĩa) + danh từ chính 'list'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"employee", pos:"n", ipa:"ɛmˈplɔɪi"}, {w:"list", pos:"n", ipa:"lɪst"} ] }
  ]},
  378: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'arrived', thì quá khứ đơn của 'arrive' (đến), nội động từ.", words: [ {w:"arrived", pos:"v", ipa:"əˈraɪvd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' (trước) + cụm danh từ 'the customer'.", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] }
  ]},
  379: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; 'are + organizing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'organizing' (V-ing) của 'organize' (tổ chức).", words: [ {w:"organizing", pos:"v", ipa:"ˈɔrɡəˌnaɪzɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' + danh từ chính 'workshop' (buổi tập huấn).", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"workshop", pos:"n", ipa:"ˈwɝkˌʃɑp"} ] }
  ]},
  380: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'team'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"team", pos:"n", ipa:"tiːm"} ] },
    { role: "V", note: "Động từ (verb) - 'finished', thì quá khứ đơn của 'finish' (hoàn thành).", words: [ {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ chính 'project'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"} ] }
  ]},
  381: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'printer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"} ] },
    { role: "V", note: "Động từ (verb) - 'needs', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"needs", pos:"v", ipa:"niːdz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'fresh' (mới) + danh từ chính 'paper' (không đếm được).", words: [ {w:"fresh", pos:"adj", ipa:"frɛʃ"}, {w:"paper", pos:"n", ipa:"ˈpeɪpər"} ] }
  ]},
  382: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'save' (lưu), động từ nguyên mẫu trong câu mệnh lệnh.", words: [ {w:"save", pos:"v", ipa:"seɪv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'work'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"work", pos:"n", ipa:"wɝk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ tần suất 'often' (thường xuyên).", words: [ {w:"often", pos:"adv", ipa:"ˈɔfən"} ] }
  ]},
  383: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'found', quá khứ bất quy tắc của 'find' (tìm thấy).", words: [ {w:"found", pos:"v", ipa:"faʊnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + tính từ 'missing' (bị thất lạc) + danh từ chính 'badge' (thẻ nhân viên).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"missing", pos:"adj", ipa:"ˈmɪsɪŋ"}, {w:"badge", pos:"n", ipa:"bædʒ"} ] }
  ]},
  384: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'accepted', thì quá khứ đơn của 'accept' (chấp nhận).", words: [ {w:"accepted", pos:"v", ipa:"ækˈsɛptɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'position' (vị trí).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"nuː"}, {w:"position", pos:"n", ipa:"pəˈzɪʃən"} ] }
  ]},
  385: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'welcomed', thì quá khứ đơn của 'welcome' (chào đón).", words: [ {w:"welcomed", pos:"v", ipa:"ˈwɛlkəmd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + tính từ 'new' + danh từ chính số ít 'employee'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"new", pos:"adj", ipa:"nuː"}, {w:"employee", pos:"n", ipa:"ɛmˈplɔɪi"} ] }
  ]},
  386: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'arrived', thì quá khứ đơn của 'arrive' (đến).", words: [ {w:"arrived", pos:"v", ipa:"əˈraɪvd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - mệnh đề trạng ngữ chỉ thời gian, liên từ 'before' + mệnh đề 'the office opened' (chủ ngữ 'the office' + động từ quá khứ 'opened').", words: [ {w:"before", pos:"conj", ipa:"bɪˈfɔr"}, {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"opened", pos:"v", ipa:"ˈoʊpənd"} ] }
  ]},
  387: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'confirm' (xác nhận), động từ nguyên mẫu trong câu mệnh lệnh.", words: [ {w:"confirm", pos:"v", ipa:"kənˈfɝm"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'attendance' (sự tham dự).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"attendance", pos:"n", ipa:"əˈtɛndəns"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  388: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; 'are + finishing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'finishing' (V-ing) của 'finish' (hoàn thành).", words: [ {w:"finishing", pos:"v", ipa:"ˈfɪnɪʃɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'monthly' (hằng tháng) + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"monthly", pos:"adj", ipa:"ˈmʌnθli"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] }
  ]},
  389: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'welcomed', thì quá khứ đơn của 'welcome' (chào đón).", words: [ {w:"welcomed", pos:"v", ipa:"ˈwɛlkəmd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + số thứ tự 'first' (đầu tiên) + danh từ chính 'visitor'.", words: [ {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"first", pos:"adj", ipa:"fɝst"}, {w:"visitor", pos:"n", ipa:"ˈvɪzətər"} ] }
  ]},
  390: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', thì quá khứ đơn của 'update' (cập nhật).", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'customer' (bổ nghĩa) + danh từ chính 'database' (cơ sở dữ liệu).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"database", pos:"n", ipa:"ˈdeɪtəˌbeɪs"} ] }
  ]},
  391: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', thì quá khứ đơn của 'answer' (trả lời, giải đáp).", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ chính số ít 'concern' (mối băn khoăn).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"concern", pos:"n", ipa:"kənˈsɝn"} ] }
  ]},
  392: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'prefers' (thích hơn), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"prefers", pos:"v", ipa:"prɪˈfɝz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ 'morning' (bổ nghĩa) + danh từ chính số nhiều 'meetings'.", words: [ {w:"morning", pos:"n", ipa:"ˈmɔrnɪŋ"}, {w:"meetings", pos:"n", ipa:"ˈmiːtɪŋz"} ] }
  ]},
  393: { parts: [
    { role: "V", note: "Động từ (verb) - trợ động từ khuyết thiếu 'Can' đứng đầu câu hỏi, dùng để nhờ.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'you'.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - 'restart' (khởi động lại), động từ nguyên mẫu sau 'Can'.", words: [ {w:"restart", pos:"v", ipa:"riˈstɑrt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'computer'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"computer", pos:"n", ipa:"kəmˈpjuːtər"} ] }
  ]},
  394: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'Our' + danh từ chính 'team'.", words: [ {w:"Our", pos:"det", ipa:"ˈaʊər"}, {w:"team", pos:"n", ipa:"tiːm"} ] },
    { role: "V", note: "Động từ (verb) - 'needs', thêm -s vì chủ ngữ 'team' là danh từ số ít.", words: [ {w:"needs", pos:"v", ipa:"niːdz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'support' (sự hỗ trợ).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"support", pos:"n", ipa:"səˈpɔrt"} ] }
  ]},
  395: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliːz"} ] },
    { role: "V", note: "Động từ (verb) - 'sign' (ký), động từ nguyên mẫu trong câu mệnh lệnh.", words: [ {w:"sign", pos:"v", ipa:"saɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'this' + danh từ chính 'document' (tài liệu).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"document", pos:"n", ipa:"ˈdɑkjəmənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ nơi chốn 'here' (ở đây).", words: [ {w:"here", pos:"adv", ipa:"hɪr"} ] }
  ]},
  396: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'checked', thì quá khứ đơn của 'check'.", words: [ {w:"checked", pos:"v", ipa:"tʃɛkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'printer'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'again' (lần nữa).", words: [ {w:"again", pos:"adv", ipa:"əˈɡɛn"} ] }
  ]},
  397: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; 'is + preparing' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiːz"} ] },
    { role: "V", note: "Động từ (verb) - 'preparing' (V-ing) của 'prepare' (chuẩn bị).", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ 'welcome' (chào đón, bổ nghĩa) + danh từ chính số nhiều 'materials' (tài liệu).", words: [ {w:"welcome", pos:"n", ipa:"ˈwɛlkəm"}, {w:"materials", pos:"n", ipa:"məˈtɪriəlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now', hay đi với thì tiếp diễn.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  398: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'shared', thì quá khứ đơn của 'share' (chia sẻ).", words: [ {w:"shared", pos:"v", ipa:"ʃɛrd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'agenda' (chương trình họp).", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"agenda", pos:"n", ipa:"əˈdʒɛndə"} ] }
  ]},
  399: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', thì quá khứ đơn của 'complete'.", words: [ {w:"completed", pos:"v", ipa:"kəmˈpliːtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'office' (bổ nghĩa) + danh từ chính 'training'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"} ] }
  ]},
  400: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'coworker'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'brought', quá khứ bất quy tắc của 'bring' (mang theo).", words: [ {w:"brought", pos:"v", ipa:"brɔt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'extra' (thêm) + danh từ chính số nhiều 'notebooks'.", words: [ {w:"extra", pos:"adj", ipa:"ˈɛkstrə"}, {w:"notebooks", pos:"n", ipa:"ˈnoʊtˌbʊks"} ] }
  ]},
  401: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ 'office' (bổ nghĩa) + danh từ chính 'internet' (mạng văn phòng).", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"internet", pos:"n", ipa:"ˈɪntərˌnɛt"} ] },
    { role: "V", note: "Động từ (verb) - 'works', thêm -s vì chủ ngữ ngôi thứ ba số ít; work ở đây = hoạt động, chạy.", words: [ {w:"works", pos:"v", ipa:"wɝks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'well' (tốt).", words: [ {w:"well", pos:"adv", ipa:"wɛl"} ] }
  ]},
  402: { parts: [
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu (modal) 'Could' đảo lên trước chủ ngữ để tạo câu hỏi, hỏi lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you', đứng sau động từ khuyết thiếu trong câu hỏi.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'answer' ở dạng nguyên mẫu sau 'Could'.", words: [ {w:"answer", pos:"v", ipa:"ˈænsər"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định 'this' + danh từ chính 'customer'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] }
  ]},
  403: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'Our' + danh từ chính 'supervisor' (trưởng nhóm, người giám sát).", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"supervisor", pos:"n", ipa:"ˈsupərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'approved', quá khứ của 'approve', thì quá khứ đơn.", words: [ {w:"approved", pos:"v", ipa:"əˈpruvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'budget' (ngân sách).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"budget", pos:"n", ipa:"ˈbʌdʒɪt"} ] }
  ]},
  404: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'return', động từ nguyên mẫu ở câu mệnh lệnh (chủ ngữ 'you' ẩn), return = trả lại.", words: [ {w:"return", pos:"v", ipa:"rɪˈtɝn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'key' (chìa khóa phòng họp).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"key", pos:"n", ipa:"ki"} ] }
  ]},
  405: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (thêm một) + danh từ 'email' (bổ nghĩa) + danh từ chính 'account'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"email", pos:"n", ipa:"ˈiˌmeɪl"}, {w:"account", pos:"n", ipa:"əˈkaʊnt"} ] }
  ]},
  406: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - trợ động từ 'is' + 'checking' (V-ing), thì hiện tại tiếp diễn.", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"checking", pos:"v", ipa:"ˈtʃɛkɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'attendance' (check attendance = điểm danh).", words: [ {w:"attendance", pos:"n", ipa:"əˈtɛndəns"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now', hay đi với thì tiếp diễn.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  407: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ của 'complete' (thêm -ed), thì quá khứ đơn.", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + tính từ 'online' (trực tuyến) + danh từ chính 'course' (khóa học).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"online", pos:"adj", ipa:"ˌɑnˈlaɪn"}, {w:"course", pos:"n", ipa:"kɔrs"} ] }
  ]},
  408: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; 'are + V-ing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'arranging' (V-ing), động từ chính của thì hiện tại tiếp diễn.", words: [ {w:"arranging", pos:"v", ipa:"əˈreɪndʒɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' (của ngày mai) + danh từ chính 'interviews' (số nhiều).", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"interviews", pos:"n", ipa:"ˈɪntərˌvjuz"} ] }
  ]},
  409: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'boss'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"boss", pos:"n", ipa:"bɔs"} ] },
    { role: "V", note: "Động từ (verb) - 'requested', quá khứ của 'request', thì quá khứ đơn (yêu cầu).", words: [ {w:"requested", pos:"v", ipa:"rɪˈkwɛstɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'quick' (nhanh) + danh từ chính 'updates' (số nhiều).", words: [ {w:"quick", pos:"adj", ipa:"kwɪk"}, {w:"updates", pos:"n", ipa:"ʌpˈdeɪts"} ] }
  ]},
  410: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'waited', quá khứ của 'wait', thì quá khứ đơn.", words: [ {w:"waited", pos:"v", ipa:"ˈweɪtɪd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'patiently' (một cách kiên nhẫn).", words: [ {w:"patiently", pos:"adv", ipa:"ˈpeɪʃəntli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ nơi chốn 'outside' (bên ngoài).", words: [ {w:"outside", pos:"adv", ipa:"ˌaʊtˈsaɪd"} ] }
  ]},
  411: { parts: [
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu (modal) 'Can' đảo lên trước chủ ngữ để tạo câu hỏi.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'we', đứng sau động từ khuyết thiếu trong câu hỏi.", words: [ {w:"we", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'postpone' ở dạng nguyên mẫu sau 'Can'.", words: [ {w:"postpone", pos:"v", ipa:"poʊstˈpoʊn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'this' + danh từ chính 'meeting' (postpone a meeting = hoãn cuộc họp).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] }
  ]},
  412: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'organized', quá khứ của 'organize', thì quá khứ đơn (sắp xếp).", words: [ {w:"organized", pos:"v", ipa:"ˈɔrɡəˌnaɪzd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' (mọi) + danh từ 'office' (bổ nghĩa) + danh từ chính 'file' (số ít sau every).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"file", pos:"n", ipa:"faɪl"} ] }
  ]},
  413: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'Our' + danh từ chính 'receptionist' (lễ tân).", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"receptionist", pos:"n", ipa:"rɪˈsɛpʃənɪst"} ] },
    { role: "V", note: "Động từ (verb) - 'booked', quá khứ của 'book', thì quá khứ đơn, book = đặt chỗ, đăng ký.", words: [ {w:"booked", pos:"v", ipa:"bʊkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'visitor' (khách đến thăm).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"visitor", pos:"n", ipa:"ˈvɪzɪtər"} ] }
  ]},
  414: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'check', động từ nguyên mẫu ở câu mệnh lệnh (chủ ngữ 'you' ẩn).", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'office' (bổ nghĩa) + danh từ chính 'calendar' (lịch).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"calendar", pos:"n", ipa:"ˈkæləndər"} ] }
  ]},
  415: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'printed', quá khứ của 'print', thì quá khứ đơn.", words: [ {w:"printed", pos:"v", ipa:"ˈprɪntɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'agenda' (chương trình họp).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"agenda", pos:"n", ipa:"əˈdʒɛndə"} ] }
  ]},
  416: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; 'is + V-ing' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'replying' (V-ing) + giới từ 'to' (reply to sth = trả lời cái gì).", words: [ {w:"replying", pos:"v", ipa:"rɪˈplaɪɪŋ"}, {w:"to", pos:"prep", ipa:"tə"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ chính 'email' (số ít sau every).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"email", pos:"n", ipa:"ˈiˌmeɪl"} ] }
  ]},
  417: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'fixed', quá khứ của 'fix', thì quá khứ đơn (sửa).", words: [ {w:"fixed", pos:"v", ipa:"fɪkst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'broken' (bị hỏng, phân từ quá khứ của break) + danh từ chính 'scanner' (máy quét).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"broken", pos:"adj", ipa:"ˈbroʊkən"}, {w:"scanner", pos:"n", ipa:"ˈskænər"} ] }
  ]},
  418: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'have', thì hiện tại đơn.", words: [ {w:"have", pos:"v", ipa:"hæv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'enough' (đủ) + danh từ 'office' (bổ nghĩa) + danh từ chính 'supplies' (đồ dùng).", words: [ {w:"enough", pos:"det", ipa:"ɪˈnʌf"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"supplies", pos:"n", ipa:"səˈplaɪz"} ] }
  ]},
  419: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'coworker' (đồng nghiệp).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'needs', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"needs", pos:"v", ipa:"nidz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'technical' (kỹ thuật) + danh từ chính 'help' (không đếm được).", words: [ {w:"technical", pos:"adj", ipa:"ˈtɛknɪkəl"}, {w:"help", pos:"n", ipa:"hɛlp"} ] }
  ]},
  420: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'The' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'room' (phòng họp).", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"room", pos:"n", ipa:"rum"} ] },
    { role: "V", note: "Động từ (verb) - 'looks' (trông có vẻ), động từ nối (linking verb), thêm -s vì chủ ngữ số ít.", words: [ {w:"looks", pos:"v", ipa:"lʊks"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'ready' (sẵn sàng), mô tả chủ ngữ sau 'looks'.", words: [ {w:"ready", pos:"adj", ipa:"ˈrɛdi"} ] }
  ]},
  421: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'switch off' (tắt), 'off' là tiểu từ trạng từ.", words: [ {w:"switch", pos:"v", ipa:"swɪtʃ"}, {w:"off", pos:"adv", ipa:"ɔf"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'projector' (máy chiếu).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"projector", pos:"n", ipa:"prəˈdʒɛktər"} ] }
  ]},
  422: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'received', quá khứ của 'receive', thì quá khứ đơn (nhận).", words: [ {w:"received", pos:"v", ipa:"rɪˈsivd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'positive' (tích cực) + danh từ 'interview' (bổ nghĩa) + danh từ chính 'results'.", words: [ {w:"positive", pos:"adj", ipa:"ˈpɑzətɪv"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"}, {w:"results", pos:"n", ipa:"rɪˈzʌlts"} ] }
  ]},
  423: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; 'is + V-ing' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'sending' (V-ing), động từ chính của thì hiện tại tiếp diễn.", words: [ {w:"sending", pos:"v", ipa:"ˈsɛndɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (thêm một) + danh từ chính 'invitation' (thư mời).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"invitation", pos:"n", ipa:"ˌɪnvəˈteɪʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now', hay đi với thì tiếp diễn.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  424: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'scheduled', quá khứ của 'schedule', thì quá khứ đơn (lên lịch).", words: [ {w:"scheduled", pos:"v", ipa:"ˈskɛdʒuld"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'next' + sở hữu cách 'week's' (của tuần sau) + danh từ chính 'meeting'.", words: [ {w:"next", pos:"adj", ipa:"nɛkst"}, {w:"week's", pos:"n", ipa:"wiks"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] }
  ]},
  425: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; 'are + V-ing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'discussing' (V-ing), động từ chính của thì hiện tại tiếp diễn.", words: [ {w:"discussing", pos:"v", ipa:"dɪˈskʌsɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ 'customer' (bổ nghĩa) + danh từ chính 'complaints' (lời phàn nàn).", words: [ {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"complaints", pos:"n", ipa:"kəmˈpleɪnts"} ] }
  ]},
  426: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewed', quá khứ của 'review', thì quá khứ đơn (đánh giá, xem lại).", words: [ {w:"reviewed", pos:"v", ipa:"rɪˈvjud"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'performance' (kết quả làm việc).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"performance", pos:"n", ipa:"pərˈfɔrməns"} ] }
  ]},
  427: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'left', quá khứ của 'leave', thì quá khứ đơn (bất quy tắc, rời đi).", words: [ {w:"left", pos:"v", ipa:"lɛft"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'happy', mô tả trạng thái chủ ngữ khi rời đi (left happy = rời đi vui vẻ).", words: [ {w:"happy", pos:"adj", ipa:"ˈhæpi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - 'today' (hôm nay), danh từ dùng như trạng ngữ chỉ thời gian.", words: [ {w:"today", pos:"n", ipa:"təˈdeɪ"} ] }
  ]},
  428: { parts: [
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu (modal) 'Could' đảo lên trước chủ ngữ để tạo câu hỏi, hỏi lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you', đứng sau động từ khuyết thiếu trong câu hỏi.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'move' ở dạng nguyên mẫu sau 'Could'.", words: [ {w:"move", pos:"v", ipa:"muv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'this' + danh từ chính 'table'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"table", pos:"n", ipa:"ˈteɪbəl"} ] }
  ]},
  429: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'update', động từ nguyên mẫu ở câu mệnh lệnh (chủ ngữ 'you' ẩn), update = cập nhật.", words: [ {w:"update", pos:"v", ipa:"ʌpˈdeɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ 'contact' (bổ nghĩa) + danh từ chính 'information' (không đếm được).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"contact", pos:"n", ipa:"ˈkɑnˌtækt"}, {w:"information", pos:"n", ipa:"ˌɪnfərˈmeɪʃən"} ] }
  ]},
  430: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ của 'complete', thì quá khứ đơn.", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ 'office' (bổ nghĩa) + danh từ chính 'checklist' (danh sách việc cần làm).", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"checklist", pos:"n", ipa:"ˈtʃɛkˌlɪst"} ] }
  ]},
  431: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'greeted', quá khứ của 'greet', thì quá khứ đơn (chào).", words: [ {w:"greeted", pos:"v", ipa:"ˈɡritɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ 'interview' (bổ nghĩa) + danh từ chính 'candidate' (ứng viên).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"}, {w:"candidate", pos:"n", ipa:"ˈkændəˌdeɪt"} ] }
  ]},
  432: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'needs', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"needs", pos:"v", ipa:"nidz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ 'computer' (bổ nghĩa) + danh từ chính 'screen' (màn hình).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"computer", pos:"n", ipa:"kəmˈpjutər"}, {w:"screen", pos:"n", ipa:"skrin"} ] }
  ]},
  433: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; 'are + V-ing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'preparing' (V-ing), động từ chính của thì hiện tại tiếp diễn.", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ 'welcome' (bổ nghĩa) + danh từ chính 'gifts' (quà chào mừng).", words: [ {w:"welcome", pos:"n", ipa:"ˈwɛlkəm"}, {w:"gifts", pos:"n", ipa:"ɡɪfts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - 'today' (hôm nay), danh từ dùng như trạng ngữ chỉ thời gian.", words: [ {w:"today", pos:"n", ipa:"təˈdeɪ"} ] }
  ]},
  434: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'supervisor'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"supervisor", pos:"n", ipa:"ˈsupərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'accepted', quá khứ của 'accept', thì quá khứ đơn (chấp nhận).", words: [ {w:"accepted", pos:"v", ipa:"ækˈsɛptɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'suggestion' (đề xuất).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"suggestion", pos:"n", ipa:"səɡˈdʒɛstʃən"} ] }
  ]},
  435: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - 'feels', động từ nối (linking verb), thêm -s vì chủ ngữ số ít.", words: [ {w:"feels", pos:"v", ipa:"filz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ so sánh hơn 'more comfortable' (thoải mái hơn), 'more' + tính từ dài.", words: [ {w:"more", pos:"adv", ipa:"mɔr"}, {w:"comfortable", pos:"adj", ipa:"ˈkʌmfərtəbəl"} ] }
  ]},
  436: { parts: [
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu (modal) 'Can' đảo lên trước chủ ngữ để tạo câu hỏi, xin phép.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'I', đứng sau động từ khuyết thiếu trong câu hỏi.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'borrow' ở dạng nguyên mẫu sau 'Can'.", words: [ {w:"borrow", pos:"v", ipa:"ˈbɑroʊ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'headset' (tai nghe).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"headset", pos:"n", ipa:"ˈhɛdˌsɛt"} ] }
  ]},
  437: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'send', động từ nguyên mẫu ở câu mệnh lệnh (chủ ngữ 'you' ẩn).", words: [ {w:"send", pos:"v", ipa:"sɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'link'.", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"link", pos:"n", ipa:"lɪŋk"} ] }
  ]},
  438: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'found', quá khứ của 'find', thì quá khứ đơn (bất quy tắc, tìm thấy).", words: [ {w:"found", pos:"v", ipa:"faʊnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + tính từ 'empty' (trống) + danh từ chính 'desk'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"empty", pos:"adj", ipa:"ˈɛmpti"}, {w:"desk", pos:"n", ipa:"dɛsk"} ] }
  ]},
  439: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; 'is + V-ing' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'updating' (V-ing), động từ chính của thì hiện tại tiếp diễn.", words: [ {w:"updating", pos:"v", ipa:"ʌpˈdeɪtɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ 'employee' (bổ nghĩa) + danh từ chính 'records' (hồ sơ).", words: [ {w:"employee", pos:"n", ipa:"ɛmˈplɔɪi"}, {w:"records", pos:"n", ipa:"ˈrɛkərdz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now', hay đi với thì tiếp diễn.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  440: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ của 'answer', thì quá khứ đơn.", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ 'interview' (bổ nghĩa) + danh từ chính 'question'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"}, {w:"question", pos:"n", ipa:"ˈkwɛstʃən"} ] }
  ]},
  441: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'shared', quá khứ của 'share', thì quá khứ đơn (chia sẻ).", words: [ {w:"shared", pos:"v", ipa:"ʃɛrd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'useful' (hữu ích) + danh từ 'work' (bổ nghĩa) + danh từ chính 'experiences' (số nhiều).", words: [ {w:"useful", pos:"adj", ipa:"ˈjusfəl"}, {w:"work", pos:"n", ipa:"wɝk"}, {w:"experiences", pos:"n", ipa:"ɪkˈspɪriənsɪz"} ] }
  ]},
  442: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'coworker'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝːkɚ"} ] },
    { role: "V", note: "Động từ (verb) - 'arrived', quá khứ của 'arrive', thì quá khứ đơn (đến nơi).", words: [ {w:"arrived", pos:"v", ipa:"əˈraɪvd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian 'on time' (đúng giờ), trạng từ 'exactly' nhấn mạnh (đúng chính xác).", words: [ {w:"exactly", pos:"adv", ipa:"ɪɡˈzæktli"}, {w:"on", pos:"prep", ipa:"ɑːn"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  443: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'printer' (máy in).", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"} ] },
    { role: "V", note: "Động từ (verb) - 'made', quá khứ của 'make', thì quá khứ đơn (bất quy tắc).", words: [ {w:"made", pos:"v", ipa:"meɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'strange' (lạ) + danh từ chính 'noises' (make noises = phát ra tiếng động).", words: [ {w:"strange", pos:"adj", ipa:"streɪndʒ"}, {w:"noises", pos:"n", ipa:"ˈnɔɪzɪz"} ] }
  ]},
  444: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'organize', động từ nguyên mẫu ở câu mệnh lệnh (chủ ngữ 'you' ẩn), organize = sắp xếp.", words: [ {w:"organize", pos:"v", ipa:"ˈɔrɡəˌnaɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định 'these' (số nhiều) + danh từ 'office' (bổ nghĩa) + danh từ chính 'folders'.", words: [ {w:"these", pos:"det", ipa:"ðiz"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"folders", pos:"n", ipa:"ˈfoʊldərz"} ] }
  ]},
  445: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot', quá khứ của 'forget', thì quá khứ đơn (bất quy tắc).", words: [ {w:"forgot", pos:"v", ipa:"fərˈɡɑt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'company' (bổ nghĩa) + danh từ chính 'notebook' (sổ tay).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"company", pos:"n", ipa:"ˈkʌmpəni"}, {w:"notebook", pos:"n", ipa:"ˈnoʊtˌbʊk"} ] }
  ]},
  446: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'invited', quá khứ của 'invite', thì quá khứ đơn (mời).", words: [ {w:"invited", pos:"v", ipa:"ɪnˈvaɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everyone' (mọi người).", words: [ {w:"everyone", pos:"pron", ipa:"ˈɛvriˌwʌn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'to' + danh từ 'lunch' (invite sb to lunch = mời ai đi ăn trưa).", words: [ {w:"to", pos:"prep", ipa:"tə"}, {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] }
  ]},
  447: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'returned', quá khứ của 'return', thì quá khứ đơn (trả lại).", words: [ {w:"returned", pos:"v", ipa:"rɪˈtɝnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'office' (bổ nghĩa) + danh từ chính 'laptop'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"laptop", pos:"n", ipa:"ˈlæpˌtɑp"} ] }
  ]},
  448: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; 'are + V-ing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'solving' (V-ing), động từ chính của thì hiện tại tiếp diễn.", words: [ {w:"solving", pos:"v", ipa:"ˈsɑlvɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ 'customer' (bổ nghĩa) + danh từ chính 'problem'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"problem", pos:"n", ipa:"ˈprɑbləm"} ] }
  ]},
  449: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'manager'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "V", note: "Động từ (verb) - 'welcomed', quá khứ của 'welcome', thì quá khứ đơn (chào đón).", words: [ {w:"welcomed", pos:"v", ipa:"ˈwɛlkəmd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'new' + danh từ chính 'teammates' (đồng đội, số nhiều).", words: [ {w:"new", pos:"adj", ipa:"nu"}, {w:"teammates", pos:"n", ipa:"ˈtimˌmeɪts"} ] }
  ]},
  450: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'filled', quá khứ của 'fill', thì quá khứ đơn (điền).", words: [ {w:"filled", pos:"v", ipa:"fɪld"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ chính 'form' (biểu mẫu).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"form", pos:"n", ipa:"fɔrm"} ] }
  ]},
  451: { parts: [
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu (modal) 'Could' đảo lên trước chủ ngữ để tạo câu hỏi, hỏi lịch sự.", words: [ {w:"Could", pos:"aux", ipa:"kʊd"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you', đứng sau động từ khuyết thiếu trong câu hỏi.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'check' ở dạng nguyên mẫu sau 'Could'.", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'this' + danh từ chính 'printer' (máy in).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"} ] }
  ]},
  452: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'keep', động từ nguyên mẫu ở câu mệnh lệnh (chủ ngữ 'you' ẩn), keep sth + nơi chốn = giữ/để cái gì ở đâu.", words: [ {w:"keep", pos:"v", ipa:"kip"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'phone'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"phone", pos:"n", ipa:"foʊn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ nơi chốn 'nearby' (ở gần).", words: [ {w:"nearby", pos:"adv", ipa:"ˈnɪrˌbaɪ"} ] }
  ]},
  453: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ của 'answer', thì quá khứ đơn.", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + sở hữu cách 'customer's' (của khách hàng) + danh từ chính 'email'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer's", pos:"n", ipa:"ˈkʌstəmərz"}, {w:"email", pos:"n", ipa:"ˈiˌmeɪl"} ] }
  ]},
  454: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; 'is + V-ing' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'preparing' (V-ing), động từ chính của thì hiện tại tiếp diễn.", words: [ {w:"preparing", pos:"v", ipa:"prɪˈpɛrɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'welcome' (bổ nghĩa) + danh từ chính 'speech' (bài phát biểu).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"welcome", pos:"n", ipa:"ˈwɛlkəm"}, {w:"speech", pos:"n", ipa:"spitʃ"} ] }
  ]},
  455: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'joined', quá khứ của 'join', thì quá khứ đơn (tham gia).", words: [ {w:"joined", pos:"v", ipa:"dʒɔɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'afternoon' (bổ nghĩa) + danh từ chính 'meeting'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"afternoon", pos:"n", ipa:"ˌæftərˈnun"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] }
  ]},
  456: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'table' (bàn họp).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"table", pos:"n", ipa:"ˈteɪbəl"} ] }
  ]},
  457: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'Our' + danh từ chính 'boss'.", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"boss", pos:"n", ipa:"bɔs"} ] },
    { role: "V", note: "Động từ (verb) - 'encouraged', quá khứ của 'encourage', thì quá khứ đơn (động viên).", words: [ {w:"encouraged", pos:"v", ipa:"ɪnˈkɝɪdʒd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'whole' (toàn bộ) + danh từ chính 'team' (cả nhóm).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"whole", pos:"adj", ipa:"hoʊl"}, {w:"team", pos:"n", ipa:"tim"} ] }
  ]},
  458: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - 'looked' (trông có vẻ), động từ nối (linking verb), thì quá khứ đơn.", words: [ {w:"looked", pos:"v", ipa:"lʊkt"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'different' (khác), mô tả chủ ngữ sau 'looked'.", words: [ {w:"different", pos:"adj", ipa:"ˈdɪfərənt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - 'today' (hôm nay), danh từ dùng như trạng ngữ chỉ thời gian.", words: [ {w:"today", pos:"n", ipa:"təˈdeɪ"} ] }
  ]},
  459: { parts: [
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu (modal) 'Can' đảo lên trước chủ ngữ để tạo câu hỏi.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you', đứng sau động từ khuyết thiếu trong câu hỏi.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'explain' ở dạng nguyên mẫu sau 'Can'.", words: [ {w:"explain", pos:"v", ipa:"ɪkˈspleɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'this' + danh từ chính 'policy' (quy định, chính sách).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"policy", pos:"n", ipa:"ˈpɑləsi"} ] }
  ]},
  460: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'finish', động từ nguyên mẫu ở câu mệnh lệnh (chủ ngữ 'you' ẩn).", words: [ {w:"finish", pos:"v", ipa:"ˈfɪnɪʃ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + 'five' (năm giờ; số từ dùng như danh từ chỉ giờ).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔr"}, {w:"five", pos:"n", ipa:"faɪv"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - 'today' (hôm nay), danh từ dùng như trạng ngữ chỉ thời gian.", words: [ {w:"today", pos:"n", ipa:"təˈdeɪ"} ] }
  ]},
  461: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', quá khứ của 'update', thì quá khứ đơn.", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'work' (bổ nghĩa) + danh từ chính 'schedule' (lịch làm việc).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"work", pos:"n", ipa:"wɝk"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] }
  ]},
  462: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'brought', quá khứ của 'bring', thì quá khứ đơn (bất quy tắc, mang đến).", words: [ {w:"brought", pos:"v", ipa:"brɔt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'extra' (thêm) + danh từ 'office' (bổ nghĩa) + danh từ chính 'supplies'.", words: [ {w:"extra", pos:"adj", ipa:"ˈɛkstrə"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"supplies", pos:"n", ipa:"səˈplaɪz"} ] }
  ]},
  463: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'completed', quá khứ của 'complete', thì quá khứ đơn.", words: [ {w:"completed", pos:"v", ipa:"kəmˈplitɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ 'training' (bổ nghĩa) + danh từ chính 'activity' (hoạt động).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"activity", pos:"n", ipa:"ækˈtɪvəti"} ] }
  ]},
  464: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; 'are + V-ing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'welcoming' (V-ing), động từ chính của thì hiện tại tiếp diễn.", words: [ {w:"welcoming", pos:"v", ipa:"ˈwɛlkəmɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (thêm một) + tính từ 'new' + danh từ chính 'employee' (nhân viên).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"new", pos:"adj", ipa:"nu"}, {w:"employee", pos:"n", ipa:"ɛmˈplɔɪi"} ] }
  ]},
  465: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'supervisor'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"supervisor", pos:"n", ipa:"ˈsupərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'thanked', quá khứ của 'thank', thì quá khứ đơn.", words: [ {w:"thanked", pos:"v", ipa:"θæŋkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + danh từ chính 'department' (phòng ban).", words: [ {w:"our", pos:"det", ipa:"aʊr"}, {w:"department", pos:"n", ipa:"dɪˈpɑrtmənt"} ] }
  ]},
  466: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'requested', quá khứ của 'request', thì quá khứ đơn (yêu cầu).", words: [ {w:"requested", pos:"v", ipa:"rɪˈkwɛstɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ so sánh hơn 'faster' (nhanh hơn) + danh từ chính 'service' (dịch vụ).", words: [ {w:"faster", pos:"adj", ipa:"ˈfæstər"}, {w:"service", pos:"n", ipa:"ˈsɝvɪs"} ] }
  ]},
  467: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'remember', động từ nguyên mẫu ở câu mệnh lệnh (chủ ngữ 'you' ẩn), remember = nhớ (mang theo).", words: [ {w:"remember", pos:"v", ipa:"rɪˈmɛmbər"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ 'office' (bổ nghĩa) + danh từ chính 'key'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"key", pos:"n", ipa:"ki"} ] }
  ]},
  468: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' + danh từ 'training' (bổ nghĩa) + danh từ chính 'session' (buổi đào tạo).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"session", pos:"n", ipa:"ˈsɛʃən"} ] }
  ]},
  469: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'confirmed', quá khứ của 'confirm', thì quá khứ đơn (xác nhận).", words: [ {w:"confirmed", pos:"v", ipa:"kənˈfɝmd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' (của ngày mai) + danh từ chính 'appointment' (cuộc hẹn).", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"appointment", pos:"n", ipa:"əˈpɔɪntmənt"} ] }
  ]},
  470: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - trợ động từ 'is' + 'checking' (V-ing), thì hiện tại tiếp diễn.", words: [ {w:"is", pos:"aux", ipa:"ɪz"}, {w:"checking", pos:"v", ipa:"ˈtʃɛkɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, danh từ 'office' (bổ nghĩa) + danh từ chính 'equipment' (thiết bị, không đếm được).", words: [ {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"equipment", pos:"n", ipa:"ɪˈkwɪpmənt"} ] }
  ]},
  471: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'finished', quá khứ của 'finish', thì quá khứ đơn.", words: [ {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ bất định 'everything' (mọi việc).", words: [ {w:"everything", pos:"pron", ipa:"ˈɛvriˌθɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'successfully' (một cách thành công).", words: [ {w:"successfully", pos:"adv", ipa:"səkˈsɛsfəli"} ] }
  ]},
  472: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'coworker'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'solved', quá khứ của 'solve', thì quá khứ đơn (giải quyết).", words: [ {w:"solved", pos:"v", ipa:"sɑlvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (thêm một) + danh từ chính 'problem'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"problem", pos:"n", ipa:"ˈprɑbləm"} ] }
  ]},
  473: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'meeting'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] },
    { role: "V", note: "Động từ (verb) - 'ended', quá khứ của 'end', thì quá khứ đơn (kết thúc).", words: [ {w:"ended", pos:"v", ipa:"ˈɛndɪd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ cách thức, 'with' + danh từ 'applause' (tràng vỗ tay, không đếm được).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"applause", pos:"n", ipa:"əˈplɔz"} ] }
  ]},
  474: { parts: [
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu (modal) 'Can' đảo lên trước chủ ngữ để tạo câu hỏi.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you', đứng sau động từ khuyết thiếu trong câu hỏi.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'help' ở dạng nguyên mẫu sau 'Can'.", words: [ {w:"help", pos:"v", ipa:"hɛlp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + danh từ chính 'receptionist' (lễ tân).", words: [ {w:"our", pos:"det", ipa:"aʊr"}, {w:"receptionist", pos:"n", ipa:"rɪˈsɛpʃənɪst"} ] }
  ]},
  475: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'bring', động từ nguyên mẫu ở câu mệnh lệnh (chủ ngữ 'you' ẩn), bring = mang theo.", words: [ {w:"bring", pos:"v", ipa:"brɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ 'employee' (bổ nghĩa) + danh từ chính 'badge' (thẻ).", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"employee", pos:"n", ipa:"ɛmˈplɔɪi"}, {w:"badge", pos:"n", ipa:"bædʒ"} ] }
  ]},
  476: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'sent', quá khứ của 'send', thì quá khứ đơn (bất quy tắc).", words: [ {w:"sent", pos:"v", ipa:"sɛnt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'final' (cuối cùng) + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"final", pos:"adj", ipa:"ˈfaɪnəl"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] }
  ]},
  477: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'smiled', quá khứ của 'smile', thì quá khứ đơn (mỉm cười), nội động từ không cần tân ngữ.", words: [ {w:"smiled", pos:"v", ipa:"smaɪld"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' (trong suốt) + 'the interview'.", words: [ {w:"during", pos:"prep", ipa:"ˈdʊrɪŋ"}, {w:"the", pos:"det", ipa:"ði"}, {w:"interview", pos:"n", ipa:"ˈɪntərˌvju"} ] }
  ]},
  478: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'checked', quá khứ của 'check', thì quá khứ đơn.", words: [ {w:"checked", pos:"v", ipa:"tʃɛkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ 'customer' (bổ nghĩa) + danh từ chính 'order' (đơn hàng).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"}, {w:"order", pos:"n", ipa:"ˈɔrdər"} ] }
  ]},
  479: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + động từ to be 'are' viết tắt (are nối chủ ngữ với tính từ).", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, tính từ chính 'ready' + 'for tomorrow's meeting' (ready for sth = sẵn sàng cho).", words: [ {w:"ready", pos:"adj", ipa:"ˈrɛdi"}, {w:"for", pos:"prep", ipa:"fɔr"}, {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"} ] }
  ]},
  480: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'Our' + danh từ chính 'team'.", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"team", pos:"n", ipa:"tim"} ] },
    { role: "V", note: "Động từ (verb) - 'celebrated', quá khứ của 'celebrate', thì quá khứ đơn (ăn mừng, chúc mừng).", words: [ {w:"celebrated", pos:"v", ipa:"ˈsɛləˌbreɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' (của hôm nay) + danh từ chính 'success' (thành công).", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"success", pos:"n", ipa:"səkˈsɛs"} ] }
  ]},
  481: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ so sánh hơn 'quieter' (yên tĩnh hơn) + danh từ chính 'workspace' (chỗ làm việc).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"quieter", pos:"adj", ipa:"ˈkwaɪətər"}, {w:"workspace", pos:"n", ipa:"ˈwɝkˌspeɪs"} ] }
  ]},
  482: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'email', động từ nguyên mẫu ở câu mệnh lệnh (chủ ngữ 'you' ẩn), email dùng như động từ = gửi qua email.", words: [ {w:"email", pos:"v", ipa:"ˈiˌmeɪl"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'updated' (đã cập nhật, phân từ quá khứ) + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"updated", pos:"adj", ipa:"ʌpˈdeɪtɪd"}, {w:"report", pos:"n", ipa:"rɪˈpɔrt"} ] }
  ]},
  483: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; 'are + V-ing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'reviewing' (V-ing), động từ chính của thì hiện tại tiếp diễn.", words: [ {w:"reviewing", pos:"v", ipa:"rɪˈvjuɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ chính 'work' (công việc, không đếm được).", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"work", pos:"n", ipa:"wɝk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'together' (cùng nhau).", words: [ {w:"together", pos:"adv", ipa:"təˈɡɛðər"} ] }
  ]},
  484: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'receptionist' (lễ tân).", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"receptionist", pos:"n", ipa:"rɪˈsɛpʃənɪst"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ của 'answer', thì quá khứ đơn.", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' + danh từ chính 'visitor' (khách đến).", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"visitor", pos:"n", ipa:"ˈvɪzətər"} ] }
  ]},
  485: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'boss'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"boss", pos:"n", ipa:"bɔs"} ] },
    { role: "V", note: "Động từ (verb) - 'approved', quá khứ của 'approve', thì quá khứ đơn (phê duyệt).", words: [ {w:"approved", pos:"v", ipa:"əˈpruvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (thêm một) + danh từ chính 'project'.", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"} ] }
  ]},
  486: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'review', động từ nguyên mẫu ở câu mệnh lệnh (chủ ngữ 'you' ẩn), review = xem xét lại.", words: [ {w:"review", pos:"v", ipa:"rɪˈvju"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'this' + danh từ chính 'contract' (hợp đồng).", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"contract", pos:"n", ipa:"ˈkɑntrækt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'carefully' (cẩn thận, kỹ).", words: [ {w:"carefully", pos:"adv", ipa:"ˈkɛrfəli"} ] }
  ]},
  487: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'finished', quá khứ của 'finish', thì quá khứ đơn.", words: [ {w:"finished", pos:"v", ipa:"ˈfɪnɪʃt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'morning' (bổ nghĩa) + danh từ chính 'tasks' (công việc buổi sáng).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"morning", pos:"n", ipa:"ˈmɔrnɪŋ"}, {w:"tasks", pos:"n", ipa:"tæsks"} ] }
  ]},
  488: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; 'are + V-ing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'welcoming' (V-ing), động từ chính của thì hiện tại tiếp diễn.", words: [ {w:"welcoming", pos:"v", ipa:"ˈwɛlkəmɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + tính từ 'new' + danh từ chính 'manager'.", words: [ {w:"our", pos:"det", ipa:"aʊr"}, {w:"new", pos:"adj", ipa:"nu"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] }
  ]},
  489: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'updated', quá khứ của 'update', thì quá khứ đơn.", words: [ {w:"updated", pos:"v", ipa:"ʌpˈdeɪtɪd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'office' (bổ nghĩa) + danh từ chính 'calendar'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"}, {w:"calendar", pos:"n", ipa:"ˈkæləndər"} ] }
  ]},
  490: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'forgot', quá khứ của 'forget', thì quá khứ đơn (bất quy tắc).", words: [ {w:"forgot", pos:"v", ipa:"fərˈɡɑt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'link'.", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"meeting", pos:"n", ipa:"ˈmitɪŋ"}, {w:"link", pos:"n", ipa:"lɪŋk"} ] }
  ]},
  491: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'My' + danh từ chính 'coworker'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊˌwɝkər"} ] },
    { role: "V", note: "Động từ (verb) - 'shared', quá khứ của 'share', thì quá khứ đơn.", words: [ {w:"shared", pos:"v", ipa:"ʃɛrd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'useful' (hữu ích) + danh từ chính 'feedback' (phản hồi, không đếm được).", words: [ {w:"useful", pos:"adj", ipa:"ˈjusfəl"}, {w:"feedback", pos:"n", ipa:"ˈfidˌbæk"} ] }
  ]},
  492: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'customer'.", words: [ {w:"The", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] },
    { role: "V", note: "Động từ (verb) - 'changed', quá khứ của 'change', thì quá khứ đơn (thay đổi).", words: [ {w:"changed", pos:"v", ipa:"tʃeɪndʒd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'appointment' (lịch hẹn).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"appointment", pos:"n", ipa:"əˈpɔɪntmənt"} ] }
  ]},
  493: { parts: [
    { role: "V", note: "Động từ (verb) - động từ khuyết thiếu (modal) 'Can' đảo lên trước chủ ngữ để tạo câu hỏi.", words: [ {w:"Can", pos:"aux", ipa:"kæn"} ] },
    { role: "S", note: "Chủ ngữ (subject) - đại từ 'you', đứng sau động từ khuyết thiếu trong câu hỏi.", words: [ {w:"you", pos:"pron", ipa:"ju"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'reserve' ở dạng nguyên mẫu sau 'Can'.", words: [ {w:"reserve", pos:"v", ipa:"rɪˈzɝv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'another' (thêm một) + danh từ chính 'room' (reserve a room = đặt phòng).", words: [ {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"room", pos:"n", ipa:"rum"} ] }
  ]},
  494: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, tính từ sở hữu 'Our' + danh từ chính 'supervisor'.", words: [ {w:"Our", pos:"det", ipa:"aʊr"}, {w:"supervisor", pos:"n", ipa:"ˈsupərˌvaɪzər"} ] },
    { role: "V", note: "Động từ (verb) - 'approved', quá khứ của 'approve', thì quá khứ đơn.", words: [ {w:"approved", pos:"v", ipa:"əˈpruvd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'schedule' (lịch trình).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"schedule", pos:"n", ipa:"ˈskɛdʒuːl"} ] }
  ]},
  495: { parts: [
    { role: "X", note: "Khác - 'Please' (làm ơn), từ lịch sự đứng đầu câu mệnh lệnh.", words: [ {w:"Please", pos:"adv", ipa:"pliz"} ] },
    { role: "V", note: "Động từ (verb) - 'bring', động từ nguyên mẫu ở câu mệnh lệnh (chủ ngữ 'you' ẩn).", words: [ {w:"bring", pos:"v", ipa:"brɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'project' (bổ nghĩa) + danh từ chính 'folder' (hồ sơ, bìa đựng tài liệu).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"project", pos:"n", ipa:"ˈprɑdʒɛkt"}, {w:"folder", pos:"n", ipa:"ˈfoʊldər"} ] }
  ]},
  496: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need', thì hiện tại đơn.", words: [ {w:"need", pos:"v", ipa:"nid"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'more' (thêm) + danh từ 'printer' (bổ nghĩa) + danh từ chính 'paper' (giấy, không đếm được).", words: [ {w:"more", pos:"det", ipa:"mɔr"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"}, {w:"paper", pos:"n", ipa:"ˈpeɪpər"} ] }
  ]},
  497: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'She's' = đại từ 'She' + trợ động từ 'is' viết tắt; 'is + V-ing' là thì hiện tại tiếp diễn.", words: [ {w:"She's", pos:"pron", ipa:"ʃiz"} ] },
    { role: "V", note: "Động từ (verb) - 'organizing' (V-ing), động từ chính của thì hiện tại tiếp diễn.", words: [ {w:"organizing", pos:"v", ipa:"ˈɔrɡəˌnaɪzɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'training' (bổ nghĩa) + danh từ chính 'materials' (tài liệu).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"materials", pos:"n", ipa:"məˈtɪriəlz"} ] }
  ]},
  498: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hi"} ] },
    { role: "V", note: "Động từ (verb) - 'answered', quá khứ của 'answer', thì quá khứ đơn.", words: [ {w:"answered", pos:"v", ipa:"ˈænsərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'manager'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'politely' (một cách lịch sự).", words: [ {w:"politely", pos:"adv", ipa:"pəˈlaɪtli"} ] }
  ]},
  499: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'We're' = đại từ 'We' + trợ động từ 'are' viết tắt; 'are + V-ing' là thì hiện tại tiếp diễn.", words: [ {w:"We're", pos:"pron", ipa:"wɪr"} ] },
    { role: "V", note: "Động từ (verb) - 'checking' (V-ing), động từ chính của thì hiện tại tiếp diễn.", words: [ {w:"checking", pos:"v", ipa:"ˈtʃɛkɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'tomorrow's' + danh từ 'visitor' (bổ nghĩa) + danh từ chính 'list' (danh sách).", words: [ {w:"tomorrow's", pos:"n", ipa:"təˈmɑroʊz"}, {w:"visitor", pos:"n", ipa:"ˈvɪzətər"}, {w:"list", pos:"n", ipa:"lɪst"} ] }
  ]},
  500: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, mạo từ 'The' + danh từ chính 'office'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɔfɪs"} ] },
    { role: "V", note: "Động từ (verb) - 'feels', động từ nối (linking verb), thêm -s vì chủ ngữ số ít.", words: [ {w:"feels", pos:"v", ipa:"filz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ so sánh hơn 'brighter' (sáng hơn), mô tả chủ ngữ.", words: [ {w:"brighter", pos:"adj", ipa:"ˈbraɪtər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - 'today' (hôm nay), danh từ dùng như trạng ngữ chỉ thời gian.", words: [ {w:"today", pos:"n", ipa:"təˈdeɪ"} ] }
  ]}
};
