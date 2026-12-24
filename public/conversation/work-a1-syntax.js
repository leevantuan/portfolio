/* Talk · Mẫu câu đi làm A1 — phân tích câu (thành phần + từ loại + IPA từng từ).
   key = id của CARDS trong work-phrases.js (id = vị trí trong WORK_PHRASES + 1).
   role: S Chủ ngữ · V Động từ · O Tân ngữ · C Bổ ngữ · A Trạng ngữ · X Khác
   pos : n Danh · v Động · aux Trợ động · adj Tính · adv Trạng · det Hạn định · pron Đại · prep Giới · conj Liên · int Thán · part Tiểu từ ('to' trước động từ nguyên mẫu)
   Dạng rút gọn (I'm, it's, don't...) giữ nguyên 1 từ, đặt trong khối thành phần chính, note ghi dạng đầy đủ.
   IPA từng từ lấy nguyên từ chuỗi ipa của câu trong work-a1-data.js.
   Kiểm tra: node tools/check-work-a1-syntax.js */
window.WORK_SYNTAX = {
  1: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'go', thì hiện tại đơn chỉ thói quen.", words: [ {w:"go", pos:"v", ipa:"ɡoʊ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ hướng, giới từ 'to' + danh từ 'work' (go to work = đi làm).", words: [ {w:"to", pos:"prep", ipa:"tə"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  2: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi thứ ba số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'works', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"works", pos:"v", ipa:"wɜːrks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ tần suất, 'every' + danh từ 'day'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"day", pos:"n", ipa:"deɪ"} ] }
  ]},
  3: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi thứ ba số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'has', dạng của 'have' với ngôi thứ ba số ít.", words: [ {w:"has", pos:"v", ipa:"hæz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ (noun phrase), mạo từ 'a' + danh từ chính 'job'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  4: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'start', thì hiện tại đơn.", words: [ {w:"start", pos:"v", ipa:"stɑːrt"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'work' (start work = bắt đầu làm việc).", words: [ {w:"work", pos:"n", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'early'.", words: [ {w:"early", pos:"adv", ipa:"ˈɜːrli"} ] }
  ]},
  5: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - to be 'am' (đi với 'I'), nối chủ ngữ với tính từ.", words: [ {w:"am", pos:"v", ipa:"æm"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'busy', mô tả trạng thái của chủ ngữ.", words: [ {w:"busy", pos:"adj", ipa:"ˈbɪzi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ chỉ thời gian, 'right' nhấn mạnh 'now' (ngay lúc này).", words: [ {w:"right", pos:"adv", ipa:"raɪt"}, {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  6: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'like', thì hiện tại đơn.", words: [ {w:"like", pos:"v", ipa:"laɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ sở hữu 'my' + danh từ chính 'job'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  7: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is' (đi với ngôi thứ ba số ít).", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, giới từ 'at' + danh từ 'work' (at work = đang ở chỗ làm).", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  8: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'work', thì hiện tại đơn.", words: [ {w:"work", pos:"v", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'together' (cùng nhau).", words: [ {w:"together", pos:"adv", ipa:"təˈɡɛðər"} ] }
  ]},
  9: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'finish', thì hiện tại đơn.", words: [ {w:"finish", pos:"v", ipa:"ˈfɪnɪʃ"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'work' (finish work = tan làm).", words: [ {w:"work", pos:"n", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'late'.", words: [ {w:"late", pos:"adv", ipa:"leɪt"} ] }
  ]},
  10: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'enjoy', theo sau là V-ing (enjoy + V-ing).", words: [ {w:"enjoy", pos:"v", ipa:"ɪnˈdʒɔɪ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh động từ (gerund phrase), 'working' + trạng từ nơi chốn 'here'.", words: [ {w:"working", pos:"v", ipa:"ˈwɜːrkɪŋ"}, {w:"here", pos:"adv", ipa:"hɪər"} ] }
  ]},
  11: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'take' trong cụm 'take a break' (nghỉ giải lao).", words: [ {w:"take", pos:"v", ipa:"teɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'a' + danh từ chính 'break'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"break", pos:"n", ipa:"breɪk"} ] }
  ]},
  12: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'reads', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"reads", pos:"v", ipa:"riːdz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'the' + danh từ chính 'news' (không đếm được).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"news", pos:"n", ipa:"njuːz"} ] }
  ]},
  13: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ chỉ định 'That'.", words: [ {w:"That", pos:"pron", ipa:"ðæt"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is', nối chủ ngữ với bổ ngữ.", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm danh từ, 'my' + danh từ chính 'mistake', cho biết chủ ngữ là gì.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"mistake", pos:"n", ipa:"mɪˈsteɪk"} ] }
  ]},
  14: { parts: [
    { role: "V", note: "Động từ (verb) - 'Thank', câu rút gọn chủ ngữ 'I' (I thank you).", words: [ {w:"Thank", pos:"v", ipa:"θæŋk"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ 'you', người được cảm ơn.", words: [ {w:"you", pos:"pron", ipa:"juː"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ lý do, 'for' + cụm danh từ 'your time' (thank sb for sth).", words: [ {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"your", pos:"det", ipa:"jɔːr"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  15: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - to be 'am', nối chủ ngữ với tính từ.", words: [ {w:"am", pos:"v", ipa:"æm"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ (adjective phrase), tính từ chính 'ready' + 'for the meeting' (ready for sth = sẵn sàng cho).", words: [ {w:"ready", pos:"adj", ipa:"ˈrɛdi"}, {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  16: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'calls', thêm -s vì chủ ngữ ngôi thứ ba số ít (call sb = gọi cho ai).", words: [ {w:"calls", pos:"v", ipa:"kɔːlz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'his' + danh từ chính 'boss'.", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"boss", pos:"n", ipa:"bɒs"} ] }
  ]},
  17: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'have' (có).", words: [ {w:"have", pos:"v", ipa:"hæv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, mạo từ 'a' + danh từ chính 'meeting'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  18: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'sends', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"sends", pos:"v", ipa:"sɛndz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'an' (vì 'email' bắt đầu bằng nguyên âm) + danh từ chính 'email'.", words: [ {w:"an", pos:"det", ipa:"ən"}, {w:"email", pos:"n", ipa:"ˈiːmeɪl"} ] }
  ]},
  19: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'sit'.", words: [ {w:"sit", pos:"v", ipa:"sɪt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'at' + cụm danh từ 'my desk'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"my", pos:"det", ipa:"maɪ"}, {w:"desk", pos:"n", ipa:"dɛsk"} ] }
  ]},
  20: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'works', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"works", pos:"v", ipa:"wɜːrks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ chỉ cách thức, trạng từ chính 'hard', 'very' nhấn mạnh.", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"hard", pos:"adv", ipa:"hɑːrd"} ] }
  ]},
  21: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need' (cần).", words: [ {w:"need", pos:"v", ipa:"niːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'more' (thêm) + danh từ chính 'time'.", words: [ {w:"more", pos:"det", ipa:"mɔːr"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  22: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'does', dạng của 'do' với ngôi thứ ba số ít.", words: [ {w:"does", pos:"v", ipa:"dʌz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'good' + danh từ chính 'work'.", words: [ {w:"good", pos:"adj", ipa:"ɡʊd"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  23: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'ask' (hỏi).", words: [ {w:"ask", pos:"v", ipa:"æsk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'boss'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"boss", pos:"n", ipa:"bɒs"} ] }
  ]},
  24: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'helps', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"helps", pos:"v", ipa:"hɛlps"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'his' + danh từ chính 'team'.", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"team", pos:"n", ipa:"tiːm"} ] }
  ]},
  25: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'leave' (rời đi).", words: [ {w:"leave", pos:"v", ipa:"liːv"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'work' (leave work = tan ca).", words: [ {w:"work", pos:"n", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now'.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  26: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'works', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"works", pos:"v", ipa:"wɜːrks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'in' + cụm danh từ 'an office'.", words: [ {w:"in", pos:"prep", ipa:"ɪn"}, {w:"an", pos:"det", ipa:"ən"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"} ] }
  ]},
  27: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'eat'.", words: [ {w:"eat", pos:"v", ipa:"iːt"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'lunch' (eat lunch, không dùng mạo từ).", words: [ {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ nơi chốn 'here'.", words: [ {w:"here", pos:"adv", ipa:"hɪər"} ] }
  ]},
  28: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'drinks', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"drinks", pos:"v", ipa:"drɪŋks"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'coffee'.", words: [ {w:"coffee", pos:"n", ipa:"ˈkɒfi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ tần suất 'daily' (hằng ngày).", words: [ {w:"daily", pos:"adv", ipa:"ˈdeɪli"} ] }
  ]},
  29: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'turn on' = bật; 'on' là tiểu từ.", words: [ {w:"turn", pos:"v", ipa:"tɜːrn"}, {w:"on", pos:"adv", ipa:"ɒn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'computer'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"computer", pos:"n", ipa:"kəmˈpjuːtər"} ] }
  ]},
  30: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'tidies' (tidy → tidies, đổi y thành ies với ngôi thứ ba số ít).", words: [ {w:"tidies", pos:"v", ipa:"ˈtaɪdiz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'her' + danh từ chính 'desk'.", words: [ {w:"her", pos:"det", ipa:"hɜːr"}, {w:"desk", pos:"n", ipa:"dɛsk"} ] }
  ]},
  31: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'come' (đến).", words: [ {w:"come", pos:"v", ipa:"kʌm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ hướng, 'to' + danh từ 'work'.", words: [ {w:"to", pos:"prep", ipa:"tə"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  32: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is', nối chủ ngữ với bổ ngữ.", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm danh từ, 'my' + danh từ chính 'boss'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"boss", pos:"n", ipa:"bɒs"} ] }
  ]},
  33: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is', nối chủ ngữ với bổ ngữ.", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm danh từ, 'my' + danh từ chính 'coworker' (đồng nghiệp).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"coworker", pos:"n", ipa:"ˈkoʊwɜːrkər"} ] }
  ]},
  34: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'answer' trong cụm 'answer the phone' (nghe máy).", words: [ {w:"answer", pos:"v", ipa:"ˈænsər"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'phone'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"phone", pos:"n", ipa:"foʊn"} ] }
  ]},
  35: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'gives', mẫu give sb sth (đưa/giao cho ai cái gì).", words: [ {w:"gives", pos:"v", ipa:"ɡɪvz"} ] },
    { role: "O", note: "Tân ngữ gián tiếp (indirect object) - đại từ 'me', người nhận.", words: [ {w:"me", pos:"pron", ipa:"miː"} ] },
    { role: "O", note: "Tân ngữ trực tiếp (direct object) - cụm danh từ, 'a' + danh từ chính 'task'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"task", pos:"n", ipa:"tæsk"} ] }
  ]},
  36: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'check' (kiểm tra).", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'email'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"email", pos:"n", ipa:"ˈiːmeɪl"} ] }
  ]},
  37: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'prints', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"prints", pos:"v", ipa:"prɪnts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'paper' (một tờ giấy).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"paper", pos:"n", ipa:"ˈpeɪpər"} ] }
  ]},
  38: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'go'.", words: [ {w:"go", pos:"v", ipa:"ɡoʊ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ nơi chốn 'home' (go home, không dùng 'to').", words: [ {w:"home", pos:"adv", ipa:"hoʊm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'early'.", words: [ {w:"early", pos:"adv", ipa:"ˈɜːrli"} ] }
  ]},
  39: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'talks' + giới từ 'to' (talk to sb = nói chuyện với ai).", words: [ {w:"talks", pos:"v", ipa:"tɔːks"}, {w:"to", pos:"prep", ipa:"tə"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ tân ngữ 'us', đứng sau giới từ 'to'.", words: [ {w:"us", pos:"pron", ipa:"ʌs"} ] }
  ]},
  40: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'work'.", words: [ {w:"work", pos:"v", ipa:"wɜːk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ tần suất, số đếm 'five' + danh từ 'days' + 'a week' (mỗi tuần).", words: [ {w:"five", pos:"det", ipa:"faɪv"}, {w:"days", pos:"n", ipa:"deɪz"}, {w:"a", pos:"det", ipa:"ə"}, {w:"week", pos:"n", ipa:"wiːk"} ] }
  ]},
  41: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is', nối chủ ngữ với tính từ.", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, tính từ chính 'busy', 'very' nhấn mạnh.", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"busy", pos:"adj", ipa:"ˈbɪzi"} ] }
  ]},
  42: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - to be phủ định 'am not' (be + not).", words: [ {w:"am", pos:"v", ipa:"æm"}, {w:"not", pos:"adv", ipa:"nɒt"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'tired' (mệt).", words: [ {w:"tired", pos:"adj", ipa:"ˈtaɪərd"} ] }
  ]},
  43: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is', nối chủ ngữ với nghề nghiệp.", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm danh từ chỉ nghề, 'a' + danh từ chính 'teacher' (nghề luôn có a/an).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"teacher", pos:"n", ipa:"ˈtiːtʃər"} ] }
  ]},
  44: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is', nối chủ ngữ với nghề nghiệp.", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm danh từ chỉ nghề, 'a' + danh từ chính 'nurse'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"nurse", pos:"n", ipa:"nɜːrs"} ] }
  ]},
  45: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - to be 'am', nối chủ ngữ với bổ ngữ.", words: [ {w:"am", pos:"v", ipa:"æm"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm danh từ, 'a' + danh từ chính 'student'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"student", pos:"n", ipa:"ˈstjuːdənt"} ] }
  ]},
  46: { parts: [
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'Nice'; câu rút gọn từ 'It's nice working with you'.", words: [ {w:"Nice", pos:"adj", ipa:"naɪs"} ] },
    { role: "S", note: "Chủ ngữ thật (subject) - cụm danh động từ (V-ing) 'working with you', đứng sau 'nice'.", words: [ {w:"working", pos:"v", ipa:"ˈwɜːrkɪŋ"}, {w:"with", pos:"prep", ipa:"wɪð"}, {w:"you", pos:"pron", ipa:"juː"} ] }
  ]},
  47: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - cụm 'get paid' (được trả lương): 'get' + quá khứ phân từ 'paid' mang nghĩa bị động.", words: [ {w:"get", pos:"v", ipa:"ɡɛt"}, {w:"paid", pos:"v", ipa:"peɪd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  48: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'finds', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"finds", pos:"v", ipa:"faɪndz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'new' + danh từ chính 'work' (không đếm được, không có 'a').", words: [ {w:"new", pos:"adj", ipa:"njuː"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  49: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'need' (cần).", words: [ {w:"need", pos:"v", ipa:"niːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'break'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"break", pos:"n", ipa:"breɪk"} ] }
  ]},
  50: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'works', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"works", pos:"v", ipa:"wɜːrks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'from' + danh từ 'home' (work from home = làm việc tại nhà).", words: [ {w:"from", pos:"prep", ipa:"frəm"}, {w:"home", pos:"n", ipa:"hoʊm"} ] }
  ]},
  51: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'boss'.", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"boss", pos:"n", ipa:"bɒs"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is', nối chủ ngữ với tính từ.", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'strict' (nghiêm khắc).", words: [ {w:"strict", pos:"adj", ipa:"strɪkt"} ] }
  ]},
  52: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'My' + danh từ chính 'shift' (ca làm).", words: [ {w:"My", pos:"det", ipa:"maɪ"}, {w:"shift", pos:"n", ipa:"ʃɪft"} ] },
    { role: "V", note: "Động từ (verb) - 'starts', thêm -s vì chủ ngữ 'my shift' là số ít.", words: [ {w:"starts", pos:"v", ipa:"stɑːrts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ giờ, 'at' + số giờ 'eight' (at + giờ cụ thể).", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"eight", pos:"n", ipa:"eɪt"} ] }
  ]},
  53: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'drive' (lái xe).", words: [ {w:"drive", pos:"v", ipa:"draɪv"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ hướng, 'to' + danh từ 'work'.", words: [ {w:"to", pos:"prep", ipa:"tə"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  54: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'walks', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"walks", pos:"v", ipa:"wɔːks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ hướng, 'to' + danh từ 'work'.", words: [ {w:"to", pos:"prep", ipa:"tə"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  55: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'talk' + giới từ 'to' (talk to sb = nói chuyện với ai).", words: [ {w:"talk", pos:"v", ipa:"tɔːk"}, {w:"to", pos:"prep", ipa:"tə"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ tân ngữ 'her'.", words: [ {w:"her", pos:"pron", ipa:"hɜːr"} ] }
  ]},
  56: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'reads', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"reads", pos:"v", ipa:"riːdz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"report", pos:"n", ipa:"rɪˈpɔːrt"} ] }
  ]},
  57: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'read'.", words: [ {w:"read", pos:"v", ipa:"riːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ số nhiều 'notes'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"notes", pos:"n", ipa:"noʊts"} ] }
  ]},
  58: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'has', dạng của 'have' với ngôi thứ ba số ít.", words: [ {w:"has", pos:"v", ipa:"hæz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'good' + danh từ số nhiều 'skills'.", words: [ {w:"good", pos:"adj", ipa:"ɡʊd"}, {w:"skills", pos:"n", ipa:"skɪlz"} ] }
  ]},
  59: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'know' (biết, hiểu).", words: [ {w:"know", pos:"v", ipa:"noʊ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'job'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  60: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'likes', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"likes", pos:"v", ipa:"laɪks"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'her' + danh từ chính 'job'.", words: [ {w:"her", pos:"det", ipa:"hɜːr"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  61: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'ask' trong cụm 'ask a question' (đặt câu hỏi).", words: [ {w:"ask", pos:"v", ipa:"æsk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'question'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"question", pos:"n", ipa:"ˈkwɛstʃən"} ] }
  ]},
  62: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'answers', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"answers", pos:"v", ipa:"ˈænsərz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'question'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"question", pos:"n", ipa:"ˈkwɛstʃən"} ] }
  ]},
  63: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'make' trong cụm 'make a list' (lập danh sách).", words: [ {w:"make", pos:"v", ipa:"meɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'list'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"list", pos:"n", ipa:"lɪst"} ] }
  ]},
  64: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'meets', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"meets", pos:"v", ipa:"miːts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'new' + danh từ số nhiều 'people'.", words: [ {w:"new", pos:"adj", ipa:"njuː"}, {w:"people", pos:"n", ipa:"ˈpiːpəl"} ] }
  ]},
  65: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'have' (có).", words: [ {w:"have", pos:"v", ipa:"hæv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'new' + danh từ chính 'task'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"task", pos:"n", ipa:"tæsk"} ] }
  ]},
  66: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'learns', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"learns", pos:"v", ipa:"lɜːrnz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'on the job' (trong lúc làm việc), giới từ 'on' + danh từ 'job'.", words: [ {w:"on", pos:"prep", ipa:"ɒn"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  67: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'want' (muốn).", words: [ {w:"want", pos:"v", ipa:"wɒnt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'job'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  68: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'gets' (nhận), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"gets", pos:"v", ipa:"ɡɛts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'more' (thêm) + danh từ số nhiều 'tasks'.", words: [ {w:"more", pos:"det", ipa:"mɔːr"}, {w:"tasks", pos:"n", ipa:"tæsks"} ] }
  ]},
  69: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'plan' (lên kế hoạch).", words: [ {w:"plan", pos:"v", ipa:"plæn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'day'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"day", pos:"n", ipa:"deɪ"} ] }
  ]},
  70: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is', nối chủ ngữ với tính từ.", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, tính từ chính 'smart', 'very' nhấn mạnh.", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"smart", pos:"adj", ipa:"smɑːrt"} ] }
  ]},
  71: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'type' (gõ máy).", words: [ {w:"type", pos:"v", ipa:"taɪp"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ chỉ cách thức, trạng từ chính 'fast', 'very' nhấn mạnh.", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"fast", pos:"adv", ipa:"fæst"} ] }
  ]},
  72: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'speaks' + giới từ 'to' (speak to sb = nói chuyện với ai).", words: [ {w:"speaks", pos:"v", ipa:"spiːks"}, {w:"to", pos:"prep", ipa:"tə"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ tân ngữ 'me'.", words: [ {w:"me", pos:"pron", ipa:"miː"} ] }
  ]},
  73: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'listen' + giới từ 'to' (listen to sb = lắng nghe ai).", words: [ {w:"listen", pos:"v", ipa:"ˈlɪsən"}, {w:"to", pos:"prep", ipa:"tə"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ tân ngữ 'him'.", words: [ {w:"him", pos:"pron", ipa:"hɪm"} ] }
  ]},
  74: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'signs' (ký), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"signs", pos:"v", ipa:"saɪnz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'paper'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"paper", pos:"n", ipa:"ˈpeɪpər"} ] }
  ]},
  75: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'hand in' = nộp; 'in' là tiểu từ.", words: [ {w:"hand", pos:"v", ipa:"hænd"}, {w:"in", pos:"adv", ipa:"ɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'report'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"report", pos:"n", ipa:"rɪˈpɔːrt"} ] }
  ]},
  76: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'drinks', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"drinks", pos:"v", ipa:"drɪŋks"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'some' (một ít) + danh từ không đếm được 'water'.", words: [ {w:"some", pos:"det", ipa:"sʌm"}, {w:"water", pos:"n", ipa:"ˈwɔːtər"} ] }
  ]},
  77: { parts: [
    { role: "C", note: "Bổ ngữ (complement) - danh từ 'Time'; câu rút gọn từ 'It's time to go home'.", words: [ {w:"Time", pos:"n", ipa:"taɪm"} ] },
    { role: "X", note: "Khác - cụm động từ nguyên mẫu có 'to' (to-infinitive) bổ nghĩa cho 'time': time to + V = đến lúc làm gì; 'home' là trạng từ.", words: [ {w:"to", pos:"part", ipa:"tə"}, {w:"go", pos:"v", ipa:"ɡoʊ"}, {w:"home", pos:"adv", ipa:"hoʊm"} ] }
  ]},
  78: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'takes' trong cụm 'take a nap' (chợp mắt).", words: [ {w:"takes", pos:"v", ipa:"teɪks"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'nap'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"nap", pos:"n", ipa:"næp"} ] }
  ]},
  79: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'use' (dùng).", words: [ {w:"use", pos:"v", ipa:"juːz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'phone'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"phone", pos:"n", ipa:"foʊn"} ] }
  ]},
  80: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'gets' trong cụm 'get a call' (nhận cuộc gọi).", words: [ {w:"gets", pos:"v", ipa:"ɡɛts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'call'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"call", pos:"n", ipa:"kɔːl"} ] }
  ]},
  81: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - 'I'm' = đại từ 'I' + trợ động từ 'am' viết tắt; 'am + working' là thì hiện tại tiếp diễn.", words: [ {w:"I'm", pos:"pron", ipa:"aɪm"} ] },
    { role: "V", note: "Động từ (verb) - 'working' (V-ing) + giới từ 'on' (work on sth = đang làm việc gì).", words: [ {w:"working", pos:"v", ipa:"ˈwɜː.kɪŋ"}, {w:"on", pos:"prep", ipa:"ɒn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'task'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"task", pos:"n", ipa:"tɑːsk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now', hay đi với thì tiếp diễn.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  82: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'finishes', thêm -es vì động từ tận cùng -sh.", words: [ {w:"finishes", pos:"v", ipa:"ˈfɪnɪʃɪz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'on time' (đúng giờ), giới từ 'on' + danh từ 'time'.", words: [ {w:"on", pos:"prep", ipa:"ɒn"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  83: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'come in' = đến (chỗ làm); 'in' là tiểu từ.", words: [ {w:"come", pos:"v", ipa:"kʌm"}, {w:"in", pos:"adv", ipa:"ɪn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'late'.", words: [ {w:"late", pos:"adv", ipa:"leɪt"} ] }
  ]},
  84: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'arrives', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"arrives", pos:"v", ipa:"əˈraɪvz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'on time' (đúng giờ), giới từ 'on' + danh từ 'time'.", words: [ {w:"on", pos:"prep", ipa:"ɒn"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  85: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'wear' (mặc).", words: [ {w:"wear", pos:"v", ipa:"wɛər"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'uniform'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"uniform", pos:"n", ipa:"ˈjuːnɪfɔːrm"} ] }
  ]},
  86: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'checks', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"checks", pos:"v", ipa:"tʃɛks"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'his' + danh từ chính 'work'.", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  87: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'help' (giúp).", words: [ {w:"help", pos:"v", ipa:"hɛlp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'friend'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"friend", pos:"n", ipa:"frɛnd"} ] }
  ]},
  88: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'teaches', thêm -es vì động từ tận cùng -ch.", words: [ {w:"teaches", pos:"v", ipa:"ˈtiːtʃɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'her' + danh từ chính 'class'.", words: [ {w:"her", pos:"det", ipa:"hɜːr"}, {w:"class", pos:"n", ipa:"klæs"} ] }
  ]},
  89: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'wait' + giới từ 'for' (wait for sb = chờ ai).", words: [ {w:"wait", pos:"v", ipa:"weɪt"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ tân ngữ 'him'.", words: [ {w:"him", pos:"pron", ipa:"hɪm"} ] }
  ]},
  90: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - to be phủ định 'is not' (be + not).", words: [ {w:"is", pos:"v", ipa:"ɪz"}, {w:"not", pos:"adv", ipa:"nɒt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ nơi chốn 'here'.", words: [ {w:"here", pos:"adv", ipa:"hɪər"} ] }
  ]},
  91: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'clean' (dọn).", words: [ {w:"clean", pos:"v", ipa:"kliːn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'desk'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"desk", pos:"n", ipa:"dɛsk"} ] }
  ]},
  92: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'puts', thêm -s vì chủ ngữ ngôi thứ ba số ít (put sth away = cất đi).", words: [ {w:"puts", pos:"v", ipa:"pʊts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ số nhiều 'files', nằm giữa 'puts' và 'away'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"files", pos:"n", ipa:"faɪlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - tiểu từ 'away' của cụm 'put sth away' (cất đi).", words: [ {w:"away", pos:"adv", ipa:"əˈweɪ"} ] }
  ]},
  93: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'make' trong cụm 'make a call' (gọi điện).", words: [ {w:"make", pos:"v", ipa:"meɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'call'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"call", pos:"n", ipa:"kɔːl"} ] }
  ]},
  94: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'joins' (gia nhập), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"joins", pos:"v", ipa:"dʒɔɪnz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + danh từ chính 'team'.", words: [ {w:"our", pos:"det", ipa:"aʊər"}, {w:"team", pos:"n", ipa:"tiːm"} ] }
  ]},
  95: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'try' trong cụm 'try my best' (cố gắng hết sức).", words: [ {w:"try", pos:"v", ipa:"traɪ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + 'best' (dùng như danh từ: điều tốt nhất).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"best", pos:"n", ipa:"bɛst"} ] }
  ]},
  96: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - to be 'is', nối chủ ngữ với tính từ.", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ, tính từ chính 'kind' (tốt bụng), 'very' nhấn mạnh.", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"kind", pos:"adj", ipa:"kaɪnd"} ] }
  ]},
  97: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'enjoy' (thích, tận hưởng).", words: [ {w:"enjoy", pos:"v", ipa:"ɪnˈdʒɔɪ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'work'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  98: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'says', dạng của 'say' với ngôi thứ ba số ít.", words: [ {w:"says", pos:"v", ipa:"sɛz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm cố định 'thank you' (lời cảm ơn), là điều được nói ra.", words: [ {w:"thank", pos:"v", ipa:"θæŋk"}, {w:"you", pos:"pron", ipa:"juː"} ] }
  ]},
  99: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'start' (bắt đầu).", words: [ {w:"start", pos:"v", ipa:"stɑːrt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'new' + danh từ chính 'project'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"project", pos:"n", ipa:"ˈprɒdʒɛkt"} ] }
  ]},
  100: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'love' (yêu thích).", words: [ {w:"love", pos:"v", ipa:"lʌv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'work'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  101: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'starts', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"starts", pos:"v", ipa:"stɑːrts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'new' + danh từ chính 'job'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  102: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'quits' (nghỉ việc), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"quits", pos:"v", ipa:"kwɪts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'her' + tính từ 'old' + danh từ chính 'job'.", words: [ {w:"her", pos:"det", ipa:"hər"}, {w:"old", pos:"adj", ipa:"oʊld"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  103: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'fill out' = điền vào; 'out' là tiểu từ.", words: [ {w:"fill", pos:"v", ipa:"fɪl"}, {w:"out", pos:"adv", ipa:"aʊt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'form' (mẫu đơn).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"form", pos:"n", ipa:"fɔːrm"} ] }
  ]},
  104: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'sign' (ký).", words: [ {w:"sign", pos:"v", ipa:"saɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'work' (bổ nghĩa như tính từ) + danh từ chính 'contract'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"contract", pos:"n", ipa:"ˈkɒntrækt"} ] }
  ]},
  105: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'share' (dùng chung).", words: [ {w:"share", pos:"v", ipa:"ʃɛr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, số đếm 'one' + tính từ 'small' + danh từ chính 'office'.", words: [ {w:"one", pos:"det", ipa:"wʌn"}, {w:"small", pos:"adj", ipa:"smɔːl"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"} ] }
  ]},
  106: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'work'.", words: [ {w:"work", pos:"v", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'in' + cụm danh từ 'a factory'.", words: [ {w:"in", pos:"prep", ipa:"ɪn"}, {w:"a", pos:"det", ipa:"ə"}, {w:"factory", pos:"n", ipa:"ˈfæktri"} ] }
  ]},
  107: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'give' trong cụm 'give a speech' (phát biểu).", words: [ {w:"give", pos:"v", ipa:"ɡɪv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'short' + danh từ chính 'speech'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"short", pos:"adj", ipa:"ʃɔːrt"}, {w:"speech", pos:"n", ipa:"spiːtʃ"} ] }
  ]},
  108: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'bring' (mang đến).", words: [ {w:"bring", pos:"v", ipa:"brɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'coffee'.", words: [ {w:"coffee", pos:"n", ipa:"ˈkɒfi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ người nhận, 'for' + đại từ 'everyone' (bring sth for sb).", words: [ {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"everyone", pos:"pron", ipa:"ˈɛvriwʌn"} ] }
  ]},
  109: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'plan' (lên kế hoạch).", words: [ {w:"plan", pos:"v", ipa:"plæn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'weekly' (hằng tuần) + danh từ chính 'schedule'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"weekly", pos:"adj", ipa:"ˈwiːkli"}, {w:"schedule", pos:"n", ipa:"ˈʃɛdjuːl"} ] }
  ]},
  110: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'work'.", words: [ {w:"work", pos:"v", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'at' + cụm danh từ 'a bank' (work at + nơi làm).", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"a", pos:"det", ipa:"ə"}, {w:"bank", pos:"n", ipa:"bæŋk"} ] }
  ]},
  111: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'runs' (điều hành, quản lý), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"runs", pos:"v", ipa:"rʌnz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'small' + danh từ chính 'shop'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"small", pos:"adj", ipa:"smɔːl"}, {w:"shop", pos:"n", ipa:"ʃɒp"} ] }
  ]},
  112: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'drives', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"drives", pos:"v", ipa:"draɪvz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'delivery' (bổ nghĩa) + danh từ chính 'truck'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"delivery", pos:"n", ipa:"dɪˈlɪvəri"}, {w:"truck", pos:"n", ipa:"trʌk"} ] }
  ]},
  113: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'teach' (dạy).", words: [ {w:"teach", pos:"v", ipa:"tiːtʃ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'at' + cụm danh từ 'a school'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"a", pos:"det", ipa:"ə"}, {w:"school", pos:"n", ipa:"skuːl"} ] }
  ]},
  114: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'cook' (nấu ăn).", words: [ {w:"cook", pos:"v", ipa:"kʊk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'in' + cụm danh từ 'a restaurant'.", words: [ {w:"in", pos:"prep", ipa:"ɪn"}, {w:"a", pos:"det", ipa:"ə"}, {w:"restaurant", pos:"n", ipa:"ˈrɛstrɒnt"} ] }
  ]},
  115: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'join' (tham gia).", words: [ {w:"join", pos:"v", ipa:"dʒɔɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'morning' (bổ nghĩa) + danh từ chính 'call'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"morning", pos:"n", ipa:"ˈmɔːrnɪŋ"}, {w:"call", pos:"n", ipa:"kɔːl"} ] }
  ]},
  116: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'send' (gửi).", words: [ {w:"send", pos:"v", ipa:"sɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'new' + danh từ chính 'order' (đơn hàng).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"order", pos:"n", ipa:"ˈɔːrdər"} ] }
  ]},
  117: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'wear' (đeo, mặc).", words: [ {w:"wear", pos:"v", ipa:"wɛr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'name' (bổ nghĩa) + danh từ chính 'tag' (name tag = thẻ tên).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"name", pos:"n", ipa:"neɪm"}, {w:"tag", pos:"n", ipa:"tæɡ"} ] }
  ]},
  118: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'carry' (mang theo).", words: [ {w:"carry", pos:"v", ipa:"ˈkæri"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'work' (bổ nghĩa) + danh từ chính 'badge' (thẻ).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"badge", pos:"n", ipa:"bædʒ"} ] }
  ]},
  119: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'park' (đỗ xe).", words: [ {w:"park", pos:"v", ipa:"pɑːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'near' (gần) + cụm danh từ 'the office'; 'the' đọc /ði/ trước nguyên âm.", words: [ {w:"near", pos:"prep", ipa:"nɪr"}, {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"} ] }
  ]},
  120: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'take' (đi bằng phương tiện): take the elevator = đi thang máy.", words: [ {w:"take", pos:"v", ipa:"teɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' (/ði/ trước nguyên âm) + danh từ chính 'elevator'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"elevator", pos:"n", ipa:"ˈɛlɪveɪtər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ hướng 'up' (lên).", words: [ {w:"up", pos:"adv", ipa:"ʌp"} ] }
  ]},
  121: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'climbs' (leo), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"climbs", pos:"v", ipa:"klaɪmz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'office' (bổ nghĩa) + danh từ chính 'stairs'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"}, {w:"stairs", pos:"n", ipa:"stɛrz"} ] }
  ]},
  122: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'swipes' (quẹt), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"swipes", pos:"v", ipa:"swaɪps"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'her' + danh từ 'work' (bổ nghĩa) + danh từ chính 'card'.", words: [ {w:"her", pos:"det", ipa:"hər"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"card", pos:"n", ipa:"kɑːrd"} ] }
  ]},
  123: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'clock in' = chấm công vào; 'in' là tiểu từ.", words: [ {w:"clock", pos:"v", ipa:"klɒk"}, {w:"in", pos:"adv", ipa:"ɪn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ giờ, 'at' + số giờ 'nine' (at + giờ cụ thể).", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"nine", pos:"n", ipa:"naɪn"} ] }
  ]},
  124: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'clock out' = chấm công ra; 'out' là tiểu từ.", words: [ {w:"clock", pos:"v", ipa:"klɒk"}, {w:"out", pos:"adv", ipa:"aʊt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ giờ, 'at' + số giờ 'five'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"five", pos:"n", ipa:"faɪv"} ] }
  ]},
  125: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'punch' (bấm lỗ/bấm thẻ).", words: [ {w:"punch", pos:"v", ipa:"pʌntʃ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'time' (bổ nghĩa) + danh từ chính 'card' (time card = thẻ chấm công).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"time", pos:"n", ipa:"taɪm"}, {w:"card", pos:"n", ipa:"kɑːrd"} ] }
  ]},
  126: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'greet' (chào).", words: [ {w:"greet", pos:"v", ipa:"ɡriːt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'office' (bổ nghĩa) + danh từ tập hợp 'staff'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"}, {w:"staff", pos:"n", ipa:"stæf"} ] }
  ]},
  127: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'waves' + giới từ 'at' (wave at sb = vẫy tay chào ai).", words: [ {w:"waves", pos:"v", ipa:"weɪvz"}, {w:"at", pos:"prep", ipa:"æt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'his' + danh từ chính 'coworker'.", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"coworker", pos:"n", ipa:"ˈkoʊwɜːrkər"} ] }
  ]},
  128: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'shakes' trong cụm 'shake hands with sb' (bắt tay ai).", words: [ {w:"shakes", pos:"v", ipa:"ʃeɪks"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'hands' (luôn dùng số nhiều trong cụm này).", words: [ {w:"hands", pos:"n", ipa:"hændz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + danh từ số nhiều 'clients'.", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"clients", pos:"n", ipa:"ˈklaɪənts"} ] }
  ]},
  129: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'welcomes', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"welcomes", pos:"v", ipa:"ˈwɛlkəmz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'new' + danh từ chính 'hire' (người mới được tuyển).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"hire", pos:"n", ipa:"haɪər"} ] }
  ]},
  130: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'trains' (đào tạo), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"trains", pos:"v", ipa:"treɪnz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'intern'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"intern", pos:"n", ipa:"ˈɪntɜːrn"} ] }
  ]},
  131: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'hire' (tuyển).", words: [ {w:"hire", pos:"v", ipa:"haɪər"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, số đếm 'two' + 'more' (thêm) + danh từ số nhiều 'workers'.", words: [ {w:"two", pos:"det", ipa:"tuː"}, {w:"more", pos:"det", ipa:"mɔːr"}, {w:"workers", pos:"n", ipa:"ˈwɜːrkərz"} ] }
  ]},
  132: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'fire' (sa thải).", words: [ {w:"fire", pos:"v", ipa:"faɪər"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'lazy' + danh từ chính 'worker'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"lazy", pos:"adj", ipa:"ˈleɪzi"}, {w:"worker", pos:"n", ipa:"ˈwɜːrkər"} ] }
  ]},
  133: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'promote' (thăng chức).", words: [ {w:"promote", pos:"v", ipa:"prəˈmoʊt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'good' + danh từ chính 'worker'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"good", pos:"adj", ipa:"ɡʊd"}, {w:"worker", pos:"n", ipa:"ˈwɜːrkər"} ] }
  ]},
  134: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'apply' + giới từ 'for' (apply for a job = nộp đơn xin việc).", words: [ {w:"apply", pos:"v", ipa:"əˈplaɪ"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'job'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  135: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'search' + giới từ 'for' (search for sth = tìm kiếm cái gì).", words: [ {w:"search", pos:"v", ipa:"sɜːrtʃ"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'new' + danh từ số nhiều 'jobs'.", words: [ {w:"new", pos:"adj", ipa:"njuː"}, {w:"jobs", pos:"n", ipa:"dʒɒbz"} ] }
  ]},
  136: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'prepare' + giới từ 'for' (prepare for sth = chuẩn bị cho).", words: [ {w:"prepare", pos:"v", ipa:"prɪˈpɛr"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'an' (trước nguyên âm) + danh từ chính 'interview'.", words: [ {w:"an", pos:"det", ipa:"ən"}, {w:"interview", pos:"n", ipa:"ˈɪntərvjuː"} ] }
  ]},
  137: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'attend' (tham dự), không cần giới từ phía sau.", words: [ {w:"attend", pos:"v", ipa:"əˈtɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'job' (bổ nghĩa) + danh từ chính 'interview'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"job", pos:"n", ipa:"dʒɒb"}, {w:"interview", pos:"n", ipa:"ˈɪntərvjuː"} ] }
  ]},
  138: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'gets' (nhận được), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"gets", pos:"v", ipa:"ɡɛts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'job' (bổ nghĩa) + danh từ chính 'offer' (job offer = lời mời làm việc).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"job", pos:"n", ipa:"dʒɒb"}, {w:"offer", pos:"n", ipa:"ˈɒfər"} ] }
  ]},
  139: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'accepts' (chấp nhận), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"accepts", pos:"v", ipa:"əkˈsɛpts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'offer'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"offer", pos:"n", ipa:"ˈɒfər"} ] }
  ]},
  140: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'write'.", words: [ {w:"write", pos:"v", ipa:"raɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'cover' (bổ nghĩa) + danh từ chính 'letter' (cover letter = thư xin việc).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"cover", pos:"n", ipa:"ˈkʌvər"}, {w:"letter", pos:"n", ipa:"ˈlɛtər"} ] }
  ]},
  141: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'updates' (cập nhật), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"updates", pos:"v", ipa:"ʌpˈdeɪts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'resume' (hồ sơ xin việc).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"resume", pos:"n", ipa:"ˈrɛzəmeɪ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  142: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'calls' (gọi điện), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"calls", pos:"v", ipa:"kɔːlz"} ] },
    { role: "A", note: "Trạng ngữ chỉ mục đích (adverbial of purpose) - 'to' + động từ nguyên mẫu 'ask' (để hỏi); ask about sth = hỏi về.", words: [ {w:"to", pos:"part", ipa:"tuː"}, {w:"ask", pos:"v", ipa:"ɑːsk"}, {w:"about", pos:"prep", ipa:"əˈbaʊt"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  143: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'wait' + giới từ 'for' (wait for sth = chờ cái gì).", words: [ {w:"wait", pos:"v", ipa:"weɪt"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'an' (trước nguyên âm) + danh từ chính 'answer'.", words: [ {w:"an", pos:"det", ipa:"ən"}, {w:"answer", pos:"n", ipa:"ˈænsər"} ] }
  ]},
  144: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'take' trong cụm 'take sick leave' (xin nghỉ ốm).", words: [ {w:"take", pos:"v", ipa:"teɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'sick' + danh từ chính 'leave' (kỳ nghỉ, không đếm được).", words: [ {w:"sick", pos:"adj", ipa:"sɪk"}, {w:"leave", pos:"n", ipa:"liːv"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  145: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'request' (xin, yêu cầu).", words: [ {w:"request", pos:"v", ipa:"rɪˈkwɛst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ 'a day off' (một ngày nghỉ), 'off' là trạng từ đi sau danh từ.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"day", pos:"n", ipa:"deɪ"}, {w:"off", pos:"adv", ipa:"ɒf"} ] }
  ]},
  146: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'book' (đặt trước).", words: [ {w:"book", pos:"v", ipa:"bʊk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'some' (vài) + danh từ 'vacation' (bổ nghĩa) + danh từ số nhiều 'days'.", words: [ {w:"some", pos:"det", ipa:"sʌm"}, {w:"vacation", pos:"n", ipa:"vəˈkeɪʃən"}, {w:"days", pos:"n", ipa:"deɪz"} ] }
  ]},
  147: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'miss' (bỏ lỡ, vắng mặt).", words: [ {w:"miss", pos:"v", ipa:"mɪs"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'work' (bổ nghĩa) + danh từ chính 'day'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"day", pos:"n", ipa:"deɪ"} ] }
  ]},
  148: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'returns' (trở lại), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"returns", pos:"v", ipa:"rɪˈtɜːrnz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'from' (từ) + cụm danh từ 'his vacation' (return from = trở về từ).", words: [ {w:"from", pos:"prep", ipa:"frəm"}, {w:"his", pos:"det", ipa:"hɪz"}, {w:"vacation", pos:"n", ipa:"vəˈkeɪʃən"} ] }
  ]},
  149: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - cụm 'call in sick' (gọi báo ốm); 'calls' thêm -s, 'in' là tiểu từ.", words: [ {w:"calls", pos:"v", ipa:"kɔːlz"}, {w:"in", pos:"adv", ipa:"ɪn"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'sick', mô tả tình trạng của chủ ngữ.", words: [ {w:"sick", pos:"adj", ipa:"sɪk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  150: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'approve' (phê duyệt).", words: [ {w:"approve", pos:"v", ipa:"əˈpruːv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ 'my time off' (thời gian nghỉ của tôi), 'off' là trạng từ đi sau danh từ.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"time", pos:"n", ipa:"taɪm"}, {w:"off", pos:"adv", ipa:"ɒf"} ] }
  ]},
  151: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'cancel' (hủy).", words: [ {w:"cancel", pos:"v", ipa:"ˈkænsəl"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'big' + danh từ chính 'order'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"big", pos:"adj", ipa:"bɪɡ"}, {w:"order", pos:"n", ipa:"ˈɔːrdər"} ] }
  ]},
  152: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'print' (in).", words: [ {w:"print", pos:"v", ipa:"prɪnt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'some' + tính từ 'new' + danh từ số nhiều 'copies' (copy → copies).", words: [ {w:"some", pos:"det", ipa:"sʌm"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"copies", pos:"n", ipa:"ˈkɒpiz"} ] }
  ]},
  153: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'scan' (quét).", words: [ {w:"scan", pos:"v", ipa:"skæn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' (/ði/ trước nguyên âm) + tính từ 'old' + danh từ số nhiều 'documents'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"old", pos:"adj", ipa:"oʊld"}, {w:"documents", pos:"n", ipa:"ˈdɒkjumənts"} ] }
  ]},
  154: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'copy' (sao chép).", words: [ {w:"copy", pos:"v", ipa:"ˈkɒpi"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'whole' (toàn bộ) + danh từ chính 'file'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"whole", pos:"adj", ipa:"hoʊl"}, {w:"file", pos:"n", ipa:"faɪl"} ] }
  ]},
  155: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'staple' (ghim bấm).", words: [ {w:"staple", pos:"v", ipa:"ˈsteɪpəl"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'loose' (rời) + danh từ số nhiều 'papers'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"loose", pos:"adj", ipa:"luːs"}, {w:"papers", pos:"n", ipa:"ˈpeɪpərz"} ] }
  ]},
  156: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'shreds' (hủy giấy), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"shreds", pos:"v", ipa:"ʃrɛdz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'old' + danh từ 'work' (bổ nghĩa) + danh từ số nhiều 'files'.", words: [ {w:"old", pos:"adj", ipa:"oʊld"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"files", pos:"n", ipa:"faɪlz"} ] }
  ]},
  157: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'labels' (dán nhãn), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"labels", pos:"v", ipa:"ˈleɪbəlz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'folder'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"folder", pos:"n", ipa:"ˈfoʊldər"} ] }
  ]},
  158: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'sign' (ký).", words: [ {w:"sign", pos:"v", ipa:"saɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'final' (cuối cùng) + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"final", pos:"adj", ipa:"ˈfaɪnəl"}, {w:"report", pos:"n", ipa:"rɪˈpɔːrt"} ] }
  ]},
  159: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'edits' (chỉnh sửa), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"edits", pos:"v", ipa:"ˈɛdɪts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + tính từ 'short' + danh từ chính 'report'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"short", pos:"adj", ipa:"ʃɔːrt"}, {w:"report", pos:"n", ipa:"rɪˈpɔːrt"} ] }
  ]},
  160: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'type' (gõ).", words: [ {w:"type", pos:"v", ipa:"taɪp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'quick' + danh từ chính 'note'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"quick", pos:"adj", ipa:"kwɪk"}, {w:"note", pos:"n", ipa:"noʊt"} ] }
  ]},
  161: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'write' (viết, ghi).", words: [ {w:"write", pos:"v", ipa:"raɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'some' + danh từ 'meeting' (bổ nghĩa) + danh từ số nhiều 'notes'.", words: [ {w:"some", pos:"det", ipa:"sʌm"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"notes", pos:"n", ipa:"noʊts"} ] }
  ]},
  162: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'draw' (vẽ).", words: [ {w:"draw", pos:"v", ipa:"drɔː"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'simple' + danh từ chính 'chart'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"simple", pos:"adj", ipa:"ˈsɪmpəl"}, {w:"chart", pos:"n", ipa:"tʃɑːrt"} ] }
  ]},
  163: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'check' (kiểm tra).", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'sales' (bổ nghĩa) + danh từ số nhiều 'numbers'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"sales", pos:"n", ipa:"seɪlz"}, {w:"numbers", pos:"n", ipa:"ˈnʌmbərz"} ] }
  ]},
  164: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'counts' (đếm), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"counts", pos:"v", ipa:"kaʊnts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'daily' + danh từ số nhiều 'sales' (doanh số).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"daily", pos:"adj", ipa:"ˈdeɪli"}, {w:"sales", pos:"n", ipa:"seɪlz"} ] }
  ]},
  165: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'add up' = cộng lại; 'adds' thêm -s, 'up' là tiểu từ.", words: [ {w:"adds", pos:"v", ipa:"ædz"}, {w:"up", pos:"adv", ipa:"ʌp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ số nhiều 'numbers'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"numbers", pos:"n", ipa:"ˈnʌmbərz"} ] }
  ]},
  166: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'shows', mẫu show sb sth (cho ai xem cái gì).", words: [ {w:"shows", pos:"v", ipa:"ʃoʊz"} ] },
    { role: "O", note: "Tân ngữ gián tiếp (indirect object) - đại từ 'me', người được xem.", words: [ {w:"me", pos:"pron", ipa:"miː"} ] },
    { role: "O", note: "Tân ngữ trực tiếp (direct object) - cụm danh từ, 'the' + danh từ số nhiều 'numbers'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"numbers", pos:"n", ipa:"ˈnʌmbərz"} ] }
  ]},
  167: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'explain' (giải thích).", words: [ {w:"explain", pos:"v", ipa:"ɪkˈspleɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'plan'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"plan", pos:"n", ipa:"plæn"} ] }
  ]},
  168: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'ask' + giới từ 'for' (ask for sth = yêu cầu, xin cái gì).", words: [ {w:"ask", pos:"v", ipa:"æsk"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'report'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"report", pos:"n", ipa:"rɪˈpɔːrt"} ] }
  ]},
  169: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'book' (đặt trước).", words: [ {w:"book", pos:"v", ipa:"bʊk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'room'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"room", pos:"n", ipa:"ruːm"} ] }
  ]},
  170: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'join' (tham gia).", words: [ {w:"join", pos:"v", ipa:"dʒɔɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'video' (bổ nghĩa) + danh từ chính 'call'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"video", pos:"n", ipa:"ˈvɪdioʊ"}, {w:"call", pos:"n", ipa:"kɔːl"} ] }
  ]},
  171: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'lead' (dẫn dắt, chủ trì).", words: [ {w:"lead", pos:"v", ipa:"liːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'team' (bổ nghĩa) + danh từ chính 'meeting'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"team", pos:"n", ipa:"tiːm"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  172: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'cancel' (hủy).", words: [ {w:"cancel", pos:"v", ipa:"ˈkænsəl"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, sở hữu cách 'today's' (của hôm nay) + danh từ 'team' (bổ nghĩa) + danh từ chính 'meeting'.", words: [ {w:"today's", pos:"n", ipa:"təˈdeɪz"}, {w:"team", pos:"n", ipa:"tiːm"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  173: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'starts', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"starts", pos:"v", ipa:"stɑːrts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'meeting'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'late' (muộn).", words: [ {w:"late", pos:"adv", ipa:"leɪt"} ] }
  ]},
  174: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'ends' (kết thúc), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"ends", pos:"v", ipa:"ɛndz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'meeting'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'early' (sớm).", words: [ {w:"early", pos:"adv", ipa:"ˈɜːrli"} ] }
  ]},
  175: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'miss' (bỏ lỡ).", words: [ {w:"miss", pos:"v", ipa:"mɪs"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'team' (bổ nghĩa) + danh từ chính 'meeting'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"team", pos:"n", ipa:"tiːm"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  176: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'raise' (giơ lên).", words: [ {w:"raise", pos:"v", ipa:"reɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'hand'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"hand", pos:"n", ipa:"hænd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ hướng 'up' (lên).", words: [ {w:"up", pos:"adv", ipa:"ʌp"} ] }
  ]},
  177: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'share' (chia sẻ).", words: [ {w:"share", pos:"v", ipa:"ʃɛr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + tính từ 'good' + danh từ chính 'idea'.", words: [ {w:"your", pos:"det", ipa:"jɔːr"}, {w:"good", pos:"adj", ipa:"ɡʊd"}, {w:"idea", pos:"n", ipa:"aɪˈdɪə"} ] }
  ]},
  178: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'note down' = ghi lại; 'down' là tiểu từ.", words: [ {w:"note", pos:"v", ipa:"noʊt"}, {w:"down", pos:"adv", ipa:"daʊn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'date'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"date", pos:"n", ipa:"deɪt"} ] }
  ]},
  179: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'remember' (nhớ).", words: [ {w:"remember", pos:"v", ipa:"rɪˈmɛmbər"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'deadline' (bổ nghĩa) + danh từ chính 'date'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"deadline", pos:"n", ipa:"ˈdɛdlaɪn"}, {w:"date", pos:"n", ipa:"deɪt"} ] }
  ]},
  180: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'forgets' (quên), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"forgets", pos:"v", ipa:"fərˈɡɛts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'deadline' (bổ nghĩa) + danh từ chính 'date'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"deadline", pos:"n", ipa:"ˈdɛdlaɪn"}, {w:"date", pos:"n", ipa:"deɪt"} ] }
  ]},
  181: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'meets' trong cụm 'meet a deadline' (kịp hạn chót).", words: [ {w:"meets", pos:"v", ipa:"miːts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'tight' (gấp, sát) + danh từ chính 'deadline'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"tight", pos:"adj", ipa:"taɪt"}, {w:"deadline", pos:"n", ipa:"ˈdɛdlaɪn"} ] }
  ]},
  182: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'finish' (hoàn thành).", words: [ {w:"finish", pos:"v", ipa:"ˈfɪnɪʃ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'project'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"project", pos:"n", ipa:"ˈprɒdʒɛkt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  183: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'start' (bắt đầu).", words: [ {w:"start", pos:"v", ipa:"stɑːrt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'big' + danh từ chính 'project'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"big", pos:"adj", ipa:"bɪɡ"}, {w:"project", pos:"n", ipa:"ˈprɒdʒɛkt"} ] }
  ]},
  184: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'review' (xem lại, rà soát).", words: [ {w:"review", pos:"v", ipa:"rɪˈvjuː"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'sales' (bổ nghĩa) + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"sales", pos:"n", ipa:"seɪlz"}, {w:"report", pos:"n", ipa:"rɪˈpɔːrt"} ] }
  ]},
  185: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'solve' (giải quyết).", words: [ {w:"solve", pos:"v", ipa:"sɒlv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'small' + danh từ chính 'problem'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"small", pos:"adj", ipa:"smɔːl"}, {w:"problem", pos:"n", ipa:"ˈprɒbləm"} ] }
  ]},
  186: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'fixes', thêm -es vì động từ tận cùng -x.", words: [ {w:"fixes", pos:"v", ipa:"fɪksɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'computer' (bổ nghĩa) + danh từ chính 'problem'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"computer", pos:"n", ipa:"kəmˈpjuːtər"}, {w:"problem", pos:"n", ipa:"ˈprɒbləm"} ] }
  ]},
  187: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'solves', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"solves", pos:"v", ipa:"sɒlvz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + sở hữu cách 'customer's' (của khách hàng) + danh từ chính 'problem'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer's", pos:"n", ipa:"ˈkʌstəmərz"}, {w:"problem", pos:"n", ipa:"ˈprɒbləm"} ] }
  ]},
  188: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'handle' (xử lý).", words: [ {w:"handle", pos:"v", ipa:"ˈhændəl"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'an' (trước nguyên âm) + tính từ 'angry' + danh từ chính 'client'.", words: [ {w:"an", pos:"det", ipa:"æn"}, {w:"angry", pos:"adj", ipa:"ˈæŋɡri"}, {w:"client", pos:"n", ipa:"ˈklaɪənt"} ] }
  ]},
  189: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'helps', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"helps", pos:"v", ipa:"hɛlps"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'new' + danh từ chính 'client'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"client", pos:"n", ipa:"ˈklaɪənt"} ] }
  ]},
  190: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'calls' (gọi điện), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"calls", pos:"v", ipa:"kɔːlz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'about' (về) + cụm danh từ 'a problem'.", words: [ {w:"about", pos:"prep", ipa:"əˈbaʊt"}, {w:"a", pos:"det", ipa:"ə"}, {w:"problem", pos:"n", ipa:"ˈprɒbləm"} ] }
  ]},
  191: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'ask' + giới từ 'for' (ask for sth = yêu cầu cái gì).", words: [ {w:"ask", pos:"v", ipa:"æsk"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'refund' (tiền hoàn lại).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"refund", pos:"n", ipa:"ˈriːfʌnd"} ] }
  ]},
  192: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'close' trong cụm 'close a deal' (chốt thương vụ).", words: [ {w:"close", pos:"v", ipa:"kloʊz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'big' + danh từ chính 'deal'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"big", pos:"adj", ipa:"bɪɡ"}, {w:"deal", pos:"n", ipa:"diːl"} ] }
  ]},
  193: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'make' trong cụm 'make a call' (gọi điện).", words: [ {w:"make", pos:"v", ipa:"meɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'sales' (bổ nghĩa) + danh từ chính 'call'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"sales", pos:"n", ipa:"seɪlz"}, {w:"call", pos:"n", ipa:"kɔːl"} ] }
  ]},
  194: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'pitch' (trình bày, chào ý tưởng).", words: [ {w:"pitch", pos:"v", ipa:"pɪtʃ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'new' + danh từ chính 'idea'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"idea", pos:"n", ipa:"aɪˈdɪə"} ] }
  ]},
  195: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'reach' (đạt tới).", words: [ {w:"reach", pos:"v", ipa:"riːtʃ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'sales' (bổ nghĩa) + danh từ chính 'goal'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"sales", pos:"n", ipa:"seɪlz"}, {w:"goal", pos:"n", ipa:"ɡoʊl"} ] }
  ]},
  196: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'misses' (không đạt), thêm -es vì động từ tận cùng -ss.", words: [ {w:"misses", pos:"v", ipa:"mɪsɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'sales' (bổ nghĩa) + danh từ chính 'goal'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"sales", pos:"n", ipa:"seɪlz"}, {w:"goal", pos:"n", ipa:"ɡoʊl"} ] }
  ]},
  197: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'beats' (vượt qua), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"beats", pos:"v", ipa:"biːts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'her' + danh từ 'sales' (bổ nghĩa) + danh từ chính 'goal'.", words: [ {w:"her", pos:"det", ipa:"hər"}, {w:"sales", pos:"n", ipa:"seɪlz"}, {w:"goal", pos:"n", ipa:"ɡoʊl"} ] }
  ]},
  198: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'praise' (khen ngợi).", words: [ {w:"praise", pos:"v", ipa:"preɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'whole' (cả) + danh từ chính 'team'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"whole", pos:"adj", ipa:"hoʊl"}, {w:"team", pos:"n", ipa:"tiːm"} ] }
  ]},
  199: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'thank' (cảm ơn).", words: [ {w:"thank", pos:"v", ipa:"θæŋk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'sales' (bổ nghĩa) + danh từ chính 'team'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"sales", pos:"n", ipa:"seɪlz"}, {w:"team", pos:"n", ipa:"tiːm"} ] }
  ]},
  200: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'earn' (kiếm được, nhận được).", words: [ {w:"earn", pos:"v", ipa:"ɜːrn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'small' + danh từ chính 'bonus'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"small", pos:"adj", ipa:"smɔːl"}, {w:"bonus", pos:"n", ipa:"ˈboʊnəs"} ] }
  ]},
  201: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - cụm 'get paid' (được trả lương): 'get' + quá khứ phân từ 'paid' mang nghĩa bị động.", words: [ {w:"get", pos:"v", ipa:"ɡɛt"}, {w:"paid", pos:"v", ipa:"peɪd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'this' + danh từ 'week' (không dùng giới từ trước 'this week').", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"week", pos:"n", ipa:"wiːk"} ] }
  ]},
  202: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'spend' (tiêu tiền).", words: [ {w:"spend", pos:"v", ipa:"spɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + tính từ 'whole' (toàn bộ) + danh từ chính 'paycheck' (tiền lương).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"whole", pos:"adj", ipa:"hoʊl"}, {w:"paycheck", pos:"n", ipa:"ˈpeɪtʃɛk"} ] }
  ]},
  203: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'save' (tiết kiệm).", words: [ {w:"save", pos:"v", ipa:"seɪv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ 'part of it' (một phần của nó), danh từ 'part' + 'of' + đại từ 'it'.", words: [ {w:"part", pos:"n", ipa:"pɑːrt"}, {w:"of", pos:"prep", ipa:"ʌv"}, {w:"it", pos:"pron", ipa:"ɪt"} ] }
  ]},
  204: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'gets' (nhận được), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"gets", pos:"v", ipa:"ɡɛts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'small' + danh từ chính 'raise' (sự tăng lương).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"small", pos:"adj", ipa:"smɔːl"}, {w:"raise", pos:"n", ipa:"reɪz"} ] }
  ]},
  205: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'asks' + giới từ 'for' (ask for sth = xin cái gì).", words: [ {w:"asks", pos:"v", ipa:"æsks"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'raise' (tăng lương).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"raise", pos:"n", ipa:"reɪz"} ] }
  ]},
  206: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'pay' (trả lương).", words: [ {w:"pay", pos:"v", ipa:"peɪ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ tập hợp 'staff'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"staff", pos:"n", ipa:"stæf"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'late' (trễ).", words: [ {w:"late", pos:"adv", ipa:"leɪt"} ] }
  ]},
  207: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'work'.", words: [ {w:"work", pos:"v", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'overtime' (làm thêm giờ).", words: [ {w:"overtime", pos:"adv", ipa:"ˈoʊvərtaɪm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'tonight' (tối nay).", words: [ {w:"tonight", pos:"adv", ipa:"təˈnaɪt"} ] }
  ]},
  208: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'book' (đặt lịch).", words: [ {w:"book", pos:"v", ipa:"bʊk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'meeting'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"meeting", pos:"n", ipa:"ˈmiː.tɪŋ"} ] }
  ]},
  209: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'take' trong cụm 'take a break' (nghỉ giải lao).", words: [ {w:"take", pos:"v", ipa:"teɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'short' + danh từ chính 'break'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"short", pos:"adj", ipa:"ʃɔːrt"}, {w:"break", pos:"n", ipa:"breɪk"} ] }
  ]},
  210: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'rest' (nghỉ ngơi).", words: [ {w:"rest", pos:"v", ipa:"rɛst"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ khoảng thời gian, 'for' + số đếm 'ten' + danh từ số nhiều 'minutes'.", words: [ {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"ten", pos:"det", ipa:"tɛn"}, {w:"minutes", pos:"n", ipa:"ˈmɪnɪts"} ] }
  ]},
  211: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'naps' (chợp mắt), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"naps", pos:"v", ipa:"næps"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' (trong lúc) + cụm danh từ 'his break'.", words: [ {w:"during", pos:"prep", ipa:"ˈdʊrɪŋ"}, {w:"his", pos:"det", ipa:"hɪz"}, {w:"break", pos:"n", ipa:"breɪk"} ] }
  ]},
  212: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'chats' (trò chuyện), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"chats", pos:"v", ipa:"tʃæts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' + cụm danh từ 'her break'.", words: [ {w:"during", pos:"prep", ipa:"ˈdʊrɪŋ"}, {w:"her", pos:"det", ipa:"hər"}, {w:"break", pos:"n", ipa:"breɪk"} ] }
  ]},
  213: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ nối (linking verb) - 'feel' (cảm thấy), theo sau là tính từ.", words: [ {w:"feel", pos:"v", ipa:"fiːl"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'sleepy' (buồn ngủ).", words: [ {w:"sleepy", pos:"adj", ipa:"ˈsliːpi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'at work' (ở chỗ làm).", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  214: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ nối (linking verb) - 'feel' (cảm thấy), theo sau là tính từ.", words: [ {w:"feel", pos:"v", ipa:"fiːl"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ đuôi -ed 'stressed' (bị căng thẳng).", words: [ {w:"stressed", pos:"adj", ipa:"strɛst"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'at work'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  215: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ nối (linking verb) - 'feel' (cảm thấy).", words: [ {w:"feel", pos:"v", ipa:"fiːl"} ] },
    { role: "C", note: "Bổ ngữ (complement) - cụm tính từ 'proud of work' (proud of sth = tự hào về).", words: [ {w:"proud", pos:"adj", ipa:"praʊd"}, {w:"of", pos:"prep", ipa:"ʌv"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  216: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ nối (linking verb) - 'seem' (có vẻ), theo sau là tính từ.", words: [ {w:"seem", pos:"v", ipa:"siːm"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'happy'.", words: [ {w:"happy", pos:"adj", ipa:"ˈhæpi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'at work'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  217: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ nối (linking verb) - 'looks' (trông có vẻ), thêm -s vì ngôi thứ ba số ít.", words: [ {w:"looks", pos:"v", ipa:"lʊks"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'tired' (mệt).", words: [ {w:"tired", pos:"adj", ipa:"ˈtaɪərd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + danh từ 'work' (sau giờ làm).", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  218: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'loves', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"loves", pos:"v", ipa:"lʌvz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'her' + tính từ 'new' + danh từ chính 'job'.", words: [ {w:"her", pos:"det", ipa:"hər"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  219: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'hates' (ghét), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"hates", pos:"v", ipa:"heɪts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'long' + danh từ chính 'commute' (quãng đường đi làm).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"long", pos:"adj", ipa:"lɒŋ"}, {w:"commute", pos:"n", ipa:"kəˈmjuːt"} ] }
  ]},
  220: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'quit' (bỏ), theo sau là V-ing (quit + V-ing).", words: [ {w:"quit", pos:"v", ipa:"kwɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - danh động từ (gerund) 'smoking'.", words: [ {w:"smoking", pos:"v", ipa:"ˈsmoʊkɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'at work'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  221: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'chat' (trò chuyện).", words: [ {w:"chat", pos:"v", ipa:"tʃæt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + cụm danh từ 'a coworker' (chat with sb).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"a", pos:"det", ipa:"ə"}, {w:"coworker", pos:"n", ipa:"ˈkoʊwɜːrkər"} ] }
  ]},
  222: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'eat'.", words: [ {w:"eat", pos:"v", ipa:"iːt"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'lunch' (không dùng mạo từ).", words: [ {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + cụm danh từ 'our coworkers'.", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"our", pos:"det", ipa:"ˈaʊə"}, {w:"coworkers", pos:"n", ipa:"ˈkəʊˌwɜː.kəz"} ] }
  ]},
  223: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'share' (chia sẻ).", words: [ {w:"share", pos:"v", ipa:"ʃɛr"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'snacks' (đồ ăn vặt).", words: [ {w:"snacks", pos:"n", ipa:"snæks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + đại từ 'everyone' (share sth with sb).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"everyone", pos:"pron", ipa:"ˈɛvriwʌn"} ] }
  ]},
  224: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'brings', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"brings", pos:"v", ipa:"brɪŋz"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'cake'.", words: [ {w:"cake", pos:"n", ipa:"keɪk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ hướng, 'to' + danh từ 'work'.", words: [ {w:"to", pos:"prep", ipa:"tuː"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  225: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'makes' trong cụm 'make coffee' (pha cà phê).", words: [ {w:"makes", pos:"v", ipa:"meɪks"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'coffee'.", words: [ {w:"coffee", pos:"n", ipa:"ˈkɒfi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'for' + đại từ 'everyone'.", words: [ {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"everyone", pos:"pron", ipa:"ˈɛvriwʌn"} ] }
  ]},
  226: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'wash' (giặt).", words: [ {w:"wash", pos:"v", ipa:"wɒʃ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'work' (bổ nghĩa) + danh từ chính 'uniform'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"uniform", pos:"n", ipa:"ˈjuːnəfɔːrm"} ] }
  ]},
  227: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'iron' (ủi quần áo).", words: [ {w:"iron", pos:"v", ipa:"ˈaɪərn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ 'work' (bổ nghĩa) + danh từ chính 'shirt'.", words: [ {w:"your", pos:"det", ipa:"jɔːr"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"shirt", pos:"n", ipa:"ʃɜːrt"} ] }
  ]},
  228: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'buy' (mua).", words: [ {w:"buy", pos:"v", ipa:"baɪ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'new' + danh từ 'work' (bổ nghĩa) + danh từ số nhiều 'shoes'.", words: [ {w:"new", pos:"adj", ipa:"njuː"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"shoes", pos:"n", ipa:"ʃuːz"} ] }
  ]},
  229: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'wear' (mặc).", words: [ {w:"wear", pos:"v", ipa:"wɛr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' (đọc /ə/ vì 'work' bắt đầu bằng phụ âm) + 'work' + danh từ chính 'uniform'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"uniform", pos:"n", ipa:"ˈjuːnəfɔːrm"} ] }
  ]},
  230: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'changes', thêm -s vì ngôi thứ ba số ít (change into sth = thay sang đồ gì).", words: [ {w:"changes", pos:"v", ipa:"tʃeɪndʒɪz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'into' + cụm danh từ 'her uniform'.", words: [ {w:"into", pos:"prep", ipa:"ˈɪntuː"}, {w:"her", pos:"det", ipa:"hər"}, {w:"uniform", pos:"n", ipa:"ˈjuːnəfɔːrm"} ] }
  ]},
  231: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'commute' (đi lại làm việc).", words: [ {w:"commute", pos:"v", ipa:"kəˈmjuːt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ phương tiện, 'by' + 'bus' (by + phương tiện, không có mạo từ).", words: [ {w:"by", pos:"prep", ipa:"baɪ"}, {w:"bus", pos:"n", ipa:"bʌs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ tần suất 'daily'.", words: [ {w:"daily", pos:"adv", ipa:"ˈdeɪli"} ] }
  ]},
  232: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'carpool' (đi chung xe).", words: [ {w:"carpool", pos:"v", ipa:"ˈkɑːrpuːl"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + cụm danh từ 'a coworker'.", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"a", pos:"det", ipa:"ə"}, {w:"coworker", pos:"n", ipa:"ˈkoʊwɜːrkər"} ] }
  ]},
  233: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'bike' (đạp xe).", words: [ {w:"bike", pos:"v", ipa:"baɪk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ hướng, 'to' + danh từ 'work'.", words: [ {w:"to", pos:"prep", ipa:"tuː"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ tần suất 'daily'.", words: [ {w:"daily", pos:"adv", ipa:"ˈdeɪli"} ] }
  ]},
  234: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'leave' (rời đi).", words: [ {w:"leave", pos:"v", ipa:"liːv"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'home' (leave home = rời nhà, không mạo từ).", words: [ {w:"home", pos:"n", ipa:"hoʊm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' (trước) + số giờ 'seven'.", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔːr"}, {w:"seven", pos:"n", ipa:"ˈsɛvən"} ] }
  ]},
  235: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'arrives' (đến), thêm -s vì ngôi thứ ba số ít (arrive at + nơi chốn).", words: [ {w:"arrives", pos:"v", ipa:"əˈraɪvz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn 'at work'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'late'.", words: [ {w:"late", pos:"adv", ipa:"leɪt"} ] }
  ]},
  236: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'arrives', thêm -s vì ngôi thứ ba số ít (arrive at + nơi chốn).", words: [ {w:"arrives", pos:"v", ipa:"əˈraɪvz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn 'at work'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'early'.", words: [ {w:"early", pos:"adv", ipa:"ˈɜːrli"} ] }
  ]},
  237: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'waits', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"waits", pos:"v", ipa:"weɪts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'in' + tính từ 'heavy' + danh từ 'traffic' (heavy traffic = kẹt xe nặng).", words: [ {w:"in", pos:"prep", ipa:"ɪn"}, {w:"heavy", pos:"adj", ipa:"ˈhɛvi"}, {w:"traffic", pos:"n", ipa:"ˈtræfɪk"} ] }
  ]},
  238: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'text' (nhắn tin), text sb = nhắn cho ai.", words: [ {w:"text", pos:"v", ipa:"tɛkst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'boss'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"boss", pos:"n", ipa:"bɒs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now'.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  239: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'email' dùng như động từ (gửi email cho ai).", words: [ {w:"email", pos:"v", ipa:"ˈiːmeɪl"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'whole' + danh từ chính 'team'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"whole", pos:"adj", ipa:"hoʊl"}, {w:"team", pos:"n", ipa:"tiːm"} ] }
  ]},
  240: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'reply' + giới từ 'to' (reply to sth = trả lời cái gì).", words: [ {w:"reply", pos:"v", ipa:"rɪˈplaɪ"}, {w:"to", pos:"prep", ipa:"tuː"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'an' (trước nguyên âm) + danh từ chính 'email'.", words: [ {w:"an", pos:"det", ipa:"æn"}, {w:"email", pos:"n", ipa:"ˈiːmeɪl"} ] }
  ]},
  241: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'forward' (chuyển tiếp).", words: [ {w:"forward", pos:"v", ipa:"ˈfɔːrwərd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, từ chỉ định 'this' + danh từ chính 'email'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"email", pos:"n", ipa:"ˈiːmeɪl"} ] }
  ]},
  242: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'reads', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"reads", pos:"v", ipa:"riːdz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'his' + danh từ 'work' (bổ nghĩa) + danh từ chính 'email'.", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"email", pos:"n", ipa:"ˈiːmeɪl"} ] }
  ]},
  243: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'deletes' (xóa), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"deletes", pos:"v", ipa:"dɪˈliːts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'an' (trước 'old' bắt đầu bằng nguyên âm) + tính từ 'old' + danh từ chính 'email'.", words: [ {w:"an", pos:"det", ipa:"æn"}, {w:"old", pos:"adj", ipa:"oʊld"}, {w:"email", pos:"n", ipa:"ˈiːmeɪl"} ] }
  ]},
  244: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'check' (kiểm tra).", words: [ {w:"check", pos:"v", ipa:"tʃek"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'printer'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"printer", pos:"n", ipa:"ˈprɪn.tə"} ] }
  ]},
  245: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'charge' (sạc pin).", words: [ {w:"charge", pos:"v", ipa:"tʃɑːrdʒ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ chính 'phone'.", words: [ {w:"your", pos:"det", ipa:"jɔːr"}, {w:"phone", pos:"n", ipa:"foʊn"} ] }
  ]},
  246: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'restart' (khởi động lại; tiền tố re- = lại).", words: [ {w:"restart", pos:"v", ipa:"riːˈstɑːrt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'office' (bổ nghĩa) + danh từ chính 'computer'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"}, {w:"computer", pos:"n", ipa:"kəmˈpjuːtər"} ] }
  ]},
  247: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'fix' (sửa).", words: [ {w:"fix", pos:"v", ipa:"fɪks"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'printer'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"} ] }
  ]},
  248: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'uses', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"uses", pos:"v", ipa:"juːzɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'office' (bổ nghĩa) + danh từ chính 'printer'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"}, {w:"printer", pos:"n", ipa:"ˈprɪntər"} ] }
  ]},
  249: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'type' (đánh máy).", words: [ {w:"type", pos:"v", ipa:"taɪp"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm trạng từ chỉ cách thức, 'fast', 'very' nhấn mạnh.", words: [ {w:"very", pos:"adv", ipa:"ˈvɛri"}, {w:"fast", pos:"adv", ipa:"fæst"} ] }
  ]},
  250: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'clean' (dọn).", words: [ {w:"clean", pos:"v", ipa:"kliːn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'work' (bổ nghĩa) + danh từ chính 'desk'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"desk", pos:"n", ipa:"dɛsk"} ] }
  ]},
  251: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'organize' (sắp xếp).", words: [ {w:"organize", pos:"v", ipa:"ˈɔːrɡənaɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ 'desk' (bổ nghĩa) + danh từ chính 'drawer' (ngăn kéo).", words: [ {w:"your", pos:"det", ipa:"jɔːr"}, {w:"desk", pos:"n", ipa:"dɛsk"}, {w:"drawer", pos:"n", ipa:"ˈdrɔːər"} ] }
  ]},
  252: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'decorate' (trang trí).", words: [ {w:"decorate", pos:"v", ipa:"ˈdek.ə.reɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + tính từ 'new' + danh từ số nhiều 'desks'.", words: [ {w:"our", pos:"det", ipa:"ˈaʊə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"desks", pos:"n", ipa:"desks"} ] }
  ]},
  253: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'move' (di chuyển).", words: [ {w:"move", pos:"v", ipa:"muːv"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'desks'.", words: [ {w:"desks", pos:"n", ipa:"dɛsks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  254: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'clean' (dọn).", words: [ {w:"clean", pos:"v", ipa:"kliːn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'kitchen' (bổ nghĩa) + danh từ chính 'area' (khu vực).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"kitchen", pos:"n", ipa:"ˈkɪtʃən"}, {w:"area", pos:"n", ipa:"ˈɛriə"} ] }
  ]},
  255: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'learn' (học).", words: [ {w:"learn", pos:"v", ipa:"lɜːrn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'new' + danh từ chính 'skill'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"skill", pos:"n", ipa:"skɪl"} ] }
  ]},
  256: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'study' (học).", words: [ {w:"study", pos:"v", ipa:"ˈstʌdi"} ] },
    { role: "A", note: "Trạng ngữ chỉ mục đích (adverbial) - cụm giới từ, 'for' + cụm danh từ 'a certificate' (study for sth = học để lấy).", words: [ {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"a", pos:"det", ipa:"ə"}, {w:"certificate", pos:"n", ipa:"sərˈtɪfɪkət"} ] }
  ]},
  257: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'attend' (tham dự), không cần giới từ.", words: [ {w:"attend", pos:"v", ipa:"əˈtɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'training' (bổ nghĩa) + danh từ chính 'class'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"class", pos:"n", ipa:"klæs"} ] }
  ]},
  258: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'practice' (luyện tập).", words: [ {w:"practice", pos:"v", ipa:"ˈpræktɪs"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'new' + danh từ chính 'skill'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"skill", pos:"n", ipa:"skɪl"} ] }
  ]},
  259: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'teaches', thêm -es vì động từ tận cùng -ch.", words: [ {w:"teaches", pos:"v", ipa:"tiːtʃɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'new' + danh từ chính 'skill'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"skill", pos:"n", ipa:"skɪl"} ] }
  ]},
  260: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'learns', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"learns", pos:"v", ipa:"lɜːrnz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'fast' (nhanh; không có dạng 'fastly').", words: [ {w:"fast", pos:"adv", ipa:"fæst"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'at work'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  261: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'follow' (tuân theo).", words: [ {w:"follow", pos:"v", ipa:"ˈfɒloʊ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'work' (bổ nghĩa) + danh từ số nhiều 'rules'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"rules", pos:"n", ipa:"ruːlz"} ] }
  ]},
  262: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'break' trong cụm 'break a rule' (vi phạm quy tắc).", words: [ {w:"break", pos:"v", ipa:"breɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'work' (bổ nghĩa) + danh từ chính 'rule'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"rule", pos:"n", ipa:"ruːl"} ] }
  ]},
  263: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'obey' (tuân theo).", words: [ {w:"obey", pos:"v", ipa:"əˈbeɪ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'safety' (bổ nghĩa) + danh từ số nhiều 'rules'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"safety", pos:"n", ipa:"ˈseɪfti"}, {w:"rules", pos:"n", ipa:"ruːlz"} ] }
  ]},
  264: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'wear' (đeo).", words: [ {w:"wear", pos:"v", ipa:"wɛr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'safety' + 'work' (hai danh từ bổ nghĩa) + danh từ số nhiều 'gloves'.", words: [ {w:"safety", pos:"n", ipa:"ˈseɪfti"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"gloves", pos:"n", ipa:"ɡlʌvz"} ] }
  ]},
  265: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'wears' (đội, mặc), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"wears", pos:"v", ipa:"wɛrz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'hard' + danh từ chính 'hat' (hard hat = mũ bảo hộ).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"hard", pos:"adj", ipa:"hɑːrd"}, {w:"hat", pos:"n", ipa:"hæt"} ] }
  ]},
  266: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'walk' (đi bộ).", words: [ {w:"walk", pos:"v", ipa:"wɔːk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'around' (quanh) + cụm danh từ 'the office'.", words: [ {w:"around", pos:"prep", ipa:"əˈraʊnd"}, {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"} ] }
  ]},
  267: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'sit' (ngồi).", words: [ {w:"sit", pos:"v", ipa:"sɪt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'near' (gần) + cụm danh từ 'the window'.", words: [ {w:"near", pos:"prep", ipa:"nɪr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"window", pos:"n", ipa:"ˈwɪndoʊ"} ] }
  ]},
  268: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'stand up' = đứng dậy; 'up' là tiểu từ.", words: [ {w:"stand", pos:"v", ipa:"stænd"}, {w:"up", pos:"adv", ipa:"ʌp"} ] },
    { role: "A", note: "Trạng ngữ chỉ mục đích (adverbial of purpose) - 'to' + động từ nguyên mẫu 'stretch' (để duỗi người).", words: [ {w:"to", pos:"part", ipa:"tuː"}, {w:"stretch", pos:"v", ipa:"strɛtʃ"} ] }
  ]},
  269: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'open' (mở).", words: [ {w:"open", pos:"v", ipa:"ˈoʊpən"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' (/ði/) + danh từ 'office' (bổ nghĩa) + danh từ chính 'door'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"}, {w:"door", pos:"n", ipa:"dɔːr"} ] }
  ]},
  270: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'closes' (đóng), thêm -s, đọc /ɪz/ vì tận cùng âm /z/.", words: [ {w:"closes", pos:"v", ipa:"kloʊzɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'office' (bổ nghĩa) + danh từ chính 'door'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"}, {w:"door", pos:"n", ipa:"dɔːr"} ] }
  ]},
  271: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'locks' (khóa), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"locks", pos:"v", ipa:"lɒks"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'office' (bổ nghĩa) + danh từ chính 'door'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"}, {w:"door", pos:"n", ipa:"dɔːr"} ] }
  ]},
  272: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'call' trong cụm 'call a meeting' (triệu tập cuộc họp).", words: [ {w:"call", pos:"v", ipa:"kɔːl"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'quick' + danh từ chính 'meeting'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"quick", pos:"adj", ipa:"kwɪk"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  273: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'cancel' (hủy).", words: [ {w:"cancel", pos:"v", ipa:"ˈkænsəl"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'client' (bổ nghĩa) + danh từ chính 'call'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"client", pos:"n", ipa:"ˈklaɪənt"}, {w:"call", pos:"n", ipa:"kɔːl"} ] }
  ]},
  274: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'join' (tham gia).", words: [ {w:"join", pos:"v", ipa:"dʒɔɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'work' (bổ nghĩa) + danh từ chính 'group'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"group", pos:"n", ipa:"ɡruːp"} ] }
  ]},
  275: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'leave' (rời khỏi), không cần giới từ.", words: [ {w:"leave", pos:"v", ipa:"liːv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'work' (bổ nghĩa) + danh từ chính 'group'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"group", pos:"n", ipa:"ɡruːp"} ] }
  ]},
  276: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'lead' (dẫn dắt).", words: [ {w:"lead", pos:"v", ipa:"liːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'big' + danh từ chính 'team'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"big", pos:"adj", ipa:"bɪɡ"}, {w:"team", pos:"n", ipa:"tiːm"} ] }
  ]},
  277: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'help' (giúp).", words: [ {w:"help", pos:"v", ipa:"hɛlp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + tính từ 'new' + danh từ chính 'coworker'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"coworker", pos:"n", ipa:"ˈkoʊwɜːrkər"} ] }
  ]},
  278: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'update' (cập nhật).", words: [ {w:"update", pos:"v", ipa:"ʌpˈdeɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'calendar' (lịch).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"calendar", pos:"n", ipa:"ˈkæl.ɪn.də"} ] }
  ]},
  279: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wi"} ] },
    { role: "V", note: "Động từ (verb) - 'trust' (tin tưởng).", words: [ {w:"trust", pos:"v", ipa:"trʌst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + tính từ 'new' + danh từ chính 'boss'.", words: [ {w:"our", pos:"det", ipa:"ˈaʊər"}, {w:"new", pos:"adj", ipa:"nuː"}, {w:"boss", pos:"n", ipa:"bɔːs"} ] }
  ]},
  280: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'respect' (tôn trọng).", words: [ {w:"respect", pos:"v", ipa:"rɪˈspɛkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'their' + tính từ 'old' + danh từ chính 'boss'.", words: [ {w:"their", pos:"det", ipa:"ðer"}, {w:"old", pos:"adj", ipa:"oʊld"}, {w:"boss", pos:"n", ipa:"bɔːs"} ] }
  ]},
  281: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'listen' + giới từ 'to' (listen to sth = lắng nghe).", words: [ {w:"listen", pos:"v", ipa:"ˈlɪsən"}, {w:"to", pos:"prep", ipa:"tuː"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ số nhiều 'ideas'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"ideas", pos:"n", ipa:"aɪˈdɪəz"} ] }
  ]},
  282: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'worry' + giới từ 'about' (worry about sth = lo lắng về).", words: [ {w:"worry", pos:"v", ipa:"ˈwʌri"}, {w:"about", pos:"prep", ipa:"əˈbaʊt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'deadline'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"deadline", pos:"n", ipa:"ˈdɛdlaɪn"} ] }
  ]},
  283: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'relax' (thư giãn).", words: [ {w:"relax", pos:"v", ipa:"rɪˈlæks"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + cụm danh từ 'a shift' (ca làm).", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"a", pos:"det", ipa:"ə"}, {w:"shift", pos:"n", ipa:"ʃɪft"} ] }
  ]},
  284: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'smile' + giới từ 'at' (smile at sb = mỉm cười với ai).", words: [ {w:"smile", pos:"v", ipa:"smaɪl"}, {w:"at", pos:"prep", ipa:"æt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'client'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"client", pos:"n", ipa:"ˈklaɪənt"} ] }
  ]},
  285: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'laugh' (cười).", words: [ {w:"laugh", pos:"v", ipa:"læf"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + cụm danh từ 'their team'.", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"their", pos:"det", ipa:"ðer"}, {w:"team", pos:"n", ipa:"tiːm"} ] }
  ]},
  286: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'yawns' (ngáp), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"yawns", pos:"v", ipa:"jɔːnz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'during' + cụm danh từ 'the meeting'.", words: [ {w:"during", pos:"prep", ipa:"ˈdʊrɪŋ"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  287: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'cook' (nấu).", words: [ {w:"cook", pos:"v", ipa:"kʊk"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'food'.", words: [ {w:"food", pos:"n", ipa:"fuːd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + 'lunch' (cho bữa trưa, không mạo từ).", words: [ {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] }
  ]},
  288: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'order' (đặt món).", words: [ {w:"order", pos:"v", ipa:"ˈɔːrdər"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'food'.", words: [ {w:"food", pos:"n", ipa:"fuːd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + 'lunch'.", words: [ {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] }
  ]},
  289: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - động từ chính 'work'.", words: [ {w:"work", pos:"v", ipa:"wɜːk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'overtime' (làm thêm giờ).", words: [ {w:"overtime", pos:"adv", ipa:"ˈəʊ.və.taɪm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ tần suất 'sometimes' (thỉnh thoảng).", words: [ {w:"sometimes", pos:"adv", ipa:"ˈsʌm.taɪmz"} ] }
  ]},
  290: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'share' (chia sẻ).", words: [ {w:"share", pos:"v", ipa:"ʃer"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'their' + danh từ chính 'lunch'.", words: [ {w:"their", pos:"det", ipa:"ðer"}, {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] }
  ]},
  291: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'orders' (đặt món), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"orders", pos:"v", ipa:"ˈɔːrdərz"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'food'.", words: [ {w:"food", pos:"n", ipa:"fuːd"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + 'lunch'.", words: [ {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] }
  ]},
  292: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'drink' (uống).", words: [ {w:"drink", pos:"v", ipa:"drɪŋk"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'water'.", words: [ {w:"water", pos:"n", ipa:"ˈwɔːtər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'at work'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  293: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'drink' (uống).", words: [ {w:"drink", pos:"v", ipa:"drɪŋk"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'tea'.", words: [ {w:"tea", pos:"n", ipa:"tiː"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'at work'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  294: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'make' trong cụm 'make tea' (pha trà).", words: [ {w:"make", pos:"v", ipa:"meɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'tea'.", words: [ {w:"tea", pos:"n", ipa:"tiː"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'for' + đại từ phản thân 'ourselves' (chính chúng tôi).", words: [ {w:"for", pos:"prep", ipa:"fə"}, {w:"ourselves", pos:"pron", ipa:"ˌaʊəˈselvz"} ] }
  ]},
  295: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'grab' (lấy nhanh, chộp).", words: [ {w:"grab", pos:"v", ipa:"ɡræb"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'quick' + danh từ chính 'snack'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"quick", pos:"adj", ipa:"kwɪk"}, {w:"snack", pos:"n", ipa:"snæk"} ] }
  ]},
  296: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'read' (đọc).", words: [ {w:"read", pos:"v", ipa:"riːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'work' (bổ nghĩa) + danh từ chính 'memo' (thông báo nội bộ).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"memo", pos:"n", ipa:"ˈmɛmoʊ"} ] }
  ]},
  297: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'post' (đăng).", words: [ {w:"post", pos:"v", ipa:"poʊst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'new' + danh từ chính 'notice' (thông báo).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"notice", pos:"n", ipa:"ˈnoʊtɪs"} ] }
  ]},
  298: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'check' (kiểm tra).", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'notice' (bổ nghĩa) + danh từ chính 'board' (notice board = bảng tin).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"notice", pos:"n", ipa:"ˈnoʊtɪs"}, {w:"board", pos:"n", ipa:"bɔːrd"} ] }
  ]},
  299: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'read' (đọc).", words: [ {w:"read", pos:"v", ipa:"riːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'policy' (chính sách).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"policy", pos:"n", ipa:"ˈpɒləsi"} ] }
  ]},
  300: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'meet' (gặp).", words: [ {w:"meet", pos:"v", ipa:"miːt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'new' + danh từ chính 'client'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"client", pos:"n", ipa:"ˈklaɪənt"} ] }
  ]},
  301: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'visit' (đến thăm), không cần giới từ.", words: [ {w:"visit", pos:"v", ipa:"ˈvɪzɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'client' (bổ nghĩa) + danh từ chính 'office'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"client", pos:"n", ipa:"ˈklaɪənt"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"} ] }
  ]},
  302: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'greet' (chào).", words: [ {w:"greet", pos:"v", ipa:"ɡriːt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'client'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"client", pos:"n", ipa:"ˈklaɪənt"} ] }
  ]},
  303: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'arrives' (đến), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"arrives", pos:"v", ipa:"əˈraɪvz"} ] },
    { role: "A", note: "Trạng ngữ chỉ mục đích (adverbial) - cụm giới từ, 'for' + cụm danh từ 'the meeting' (đến để dự họp).", words: [ {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  304: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'manage' (quản lý).", words: [ {w:"manage", pos:"v", ipa:"ˈmænɪdʒ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'small' + danh từ chính 'team'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"small", pos:"adj", ipa:"smɔːl"}, {w:"team", pos:"n", ipa:"tiːm"} ] }
  ]},
  305: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'supervise' (giám sát).", words: [ {w:"supervise", pos:"v", ipa:"ˈsuːpərvaɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'night' (bổ nghĩa) + danh từ chính 'shift' (night shift = ca đêm).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"night", pos:"n", ipa:"naɪt"}, {w:"shift", pos:"n", ipa:"ʃɪft"} ] }
  ]},
  306: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'lead' (dẫn dắt).", words: [ {w:"lead", pos:"v", ipa:"liːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'morning' (bổ nghĩa) + danh từ chính 'shift'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"morning", pos:"n", ipa:"ˈmɔːrnɪŋ"}, {w:"shift", pos:"n", ipa:"ʃɪft"} ] }
  ]},
  307: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'work' (work the night shift = làm ca đêm, không cần giới từ).", words: [ {w:"work", pos:"v", ipa:"wɜːrk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'night' (bổ nghĩa) + danh từ chính 'shift'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"night", pos:"n", ipa:"naɪt"}, {w:"shift", pos:"n", ipa:"ʃɪft"} ] }
  ]},
  308: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'swaps' (đổi), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"swaps", pos:"v", ipa:"swɒps"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'shifts' (đổi ca thì luôn số nhiều).", words: [ {w:"shifts", pos:"n", ipa:"ʃɪfts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'with' + đại từ tân ngữ 'me' (swap sth with sb).", words: [ {w:"with", pos:"prep", ipa:"wɪð"}, {w:"me", pos:"pron", ipa:"miː"} ] }
  ]},
  309: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'get' (nhận, bị).", words: [ {w:"get", pos:"v", ipa:"ɡɛt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'warning' (lời cảnh cáo).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"warning", pos:"n", ipa:"ˈwɔːrnɪŋ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  310: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'make' trong cụm 'make a mistake' (mắc lỗi; không dùng 'do').", words: [ {w:"make", pos:"v", ipa:"meɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'big' + danh từ chính 'mistake'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"big", pos:"adj", ipa:"bɪɡ"}, {w:"mistake", pos:"n", ipa:"mɪˈsteɪk"} ] }
  ]},
  311: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'fix' (sửa).", words: [ {w:"fix", pos:"v", ipa:"fɪks"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + 'own' (của chính mình, nhấn mạnh) + danh từ số nhiều 'mistakes'.", words: [ {w:"our", pos:"det", ipa:"ˌaʊə"}, {w:"own", pos:"adj", ipa:"rəʊn"}, {w:"mistakes", pos:"n", ipa:"mɪˈsteɪks"} ] }
  ]},
  312: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'apologize' (xin lỗi), apologize for sth = xin lỗi vì.", words: [ {w:"apologize", pos:"v", ipa:"əˈpɒlədʒaɪz"} ] },
    { role: "A", note: "Trạng ngữ chỉ lý do (adverbial) - cụm giới từ, 'for' + cụm danh từ 'the mistake'.", words: [ {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"mistake", pos:"n", ipa:"mɪˈsteɪk"} ] }
  ]},
  313: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'retire' (nghỉ hưu); hiện tại đơn dùng cho việc tương lai đã định.", words: [ {w:"retire", pos:"v", ipa:"rɪˈtaɪər"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian 'next year' (không dùng giới từ trước 'next').", words: [ {w:"next", pos:"det", ipa:"nɛkst"}, {w:"year", pos:"n", ipa:"jɪr"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'soon' (sớm thôi).", words: [ {w:"soon", pos:"adv", ipa:"suːn"} ] }
  ]},
  314: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'resigns' (từ chức), thêm -s vì ngôi thứ ba số ít (resign from sth).", words: [ {w:"resigns", pos:"v", ipa:"rɪˈzaɪnz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'from' + cụm danh từ 'her job'.", words: [ {w:"from", pos:"prep", ipa:"frəm"}, {w:"her", pos:"det", ipa:"hə"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  315: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'transfer' (chuyển công tác).", words: [ {w:"transfer", pos:"v", ipa:"trænsˈfɜːr"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ hướng, 'to' + 'another' (một ... khác) + danh từ 'branch' (chi nhánh).", words: [ {w:"to", pos:"prep", ipa:"tuː"}, {w:"another", pos:"det", ipa:"əˈnʌðər"}, {w:"branch", pos:"n", ipa:"bræntʃ"} ] }
  ]},
  316: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'change' (thay đổi).", words: [ {w:"change", pos:"v", ipa:"tʃeɪndʒ"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'jobs' (change jobs = đổi việc, luôn số nhiều).", words: [ {w:"jobs", pos:"n", ipa:"dʒɒbz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian 'this year'.", words: [ {w:"this", pos:"det", ipa:"ðɪs"}, {w:"year", pos:"n", ipa:"jɪr"} ] }
  ]},
  317: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'dream' + giới từ 'of' (dream of sth = mơ về).", words: [ {w:"dream", pos:"v", ipa:"driːm"}, {w:"of", pos:"prep", ipa:"ʌv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'promotion' (sự thăng chức).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"promotion", pos:"n", ipa:"prəˈmoʊʃən"} ] }
  ]},
  318: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'get' (nhận được).", words: [ {w:"get", pos:"v", ipa:"ɡɛt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'big' + danh từ chính 'promotion'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"big", pos:"adj", ipa:"bɪɡ"}, {w:"promotion", pos:"n", ipa:"prəˈmoʊʃən"} ] }
  ]},
  319: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'hope' + giới từ 'for' (hope for sth = hy vọng có).", words: [ {w:"hope", pos:"v", ipa:"hoʊp"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'raise' (tăng lương).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"raise", pos:"n", ipa:"reɪz"} ] }
  ]},
  320: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'own' (sở hữu).", words: [ {w:"own", pos:"v", ipa:"oʊn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'small' + danh từ chính 'business'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"small", pos:"adj", ipa:"smɔːl"}, {w:"business", pos:"n", ipa:"ˈbɪznəs"} ] }
  ]},
  321: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'start' (bắt đầu, khởi nghiệp).", words: [ {w:"start", pos:"v", ipa:"stɑːrt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + 'own' (riêng) + danh từ chính 'business'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"own", pos:"adj", ipa:"oʊn"}, {w:"business", pos:"n", ipa:"ˈbɪznəs"} ] }
  ]},
  322: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'close' (đóng cửa).", words: [ {w:"close", pos:"v", ipa:"kloʊz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' + tính từ 'small' + danh từ chính 'shop'.", words: [ {w:"our", pos:"det", ipa:"ˈaʊr"}, {w:"small", pos:"adj", ipa:"smɔːl"}, {w:"shop", pos:"n", ipa:"ʃɑːp"} ] }
  ]},
  323: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'check' (kiểm tra).", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'work' (bổ nghĩa) + danh từ chính 'schedule'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"schedule", pos:"n", ipa:"ˈʃɛdjuːl"} ] }
  ]},
  324: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - cụm bị động 'get + quá khứ phân từ': 'gets promoted' = được thăng chức.", words: [ {w:"gets", pos:"v", ipa:"ɡets"}, {w:"promoted", pos:"v", ipa:"prəˈmoʊ.t̬ɪd"} ] }
  ]},
  325: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'pick' (chọn).", words: [ {w:"pick", pos:"v", ipa:"pɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'morning' (bổ nghĩa) + danh từ chính 'shift'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"morning", pos:"n", ipa:"ˈmɔːrnɪŋ"}, {w:"shift", pos:"n", ipa:"ʃɪft"} ] }
  ]},
  326: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'prefer' (thích hơn).", words: [ {w:"prefer", pos:"v", ipa:"prɪˈfɜːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'night' (bổ nghĩa) + danh từ chính 'shift'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"night", pos:"n", ipa:"naɪt"}, {w:"shift", pos:"n", ipa:"ʃɪft"} ] }
  ]},
  327: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'wait' + giới từ 'for' (wait for sth = chờ).", words: [ {w:"wait", pos:"v", ipa:"weɪt"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'bus'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"bus", pos:"n", ipa:"bʌs"} ] }
  ]},
  328: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'run' (chạy).", words: [ {w:"run", pos:"v", ipa:"rʌn"} ] },
    { role: "A", note: "Trạng ngữ chỉ mục đích (adverbial of purpose) - 'to' + động từ nguyên mẫu 'catch' + tân ngữ 'it' (để bắt kịp nó).", words: [ {w:"to", pos:"part", ipa:"tuː"}, {w:"catch", pos:"v", ipa:"kætʃ"}, {w:"it", pos:"pron", ipa:"ɪt"} ] }
  ]},
  329: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'miss' (lỡ chuyến).", words: [ {w:"miss", pos:"v", ipa:"mɪs"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'morning' (bổ nghĩa) + danh từ chính 'bus'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"morning", pos:"n", ipa:"ˈmɔː.nɪŋ"}, {w:"bus", pos:"n", ipa:"bʌs"} ] }
  ]},
  330: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'walk' (đi bộ).", words: [ {w:"walk", pos:"v", ipa:"wɔːk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'fast'.", words: [ {w:"fast", pos:"adv", ipa:"fæst"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ hướng, 'to' + danh từ 'work'.", words: [ {w:"to", pos:"prep", ipa:"tuː"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  331: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'hang up' = treo lên; 'up' là tiểu từ.", words: [ {w:"hang", pos:"v", ipa:"hæŋ"}, {w:"up", pos:"adv", ipa:"ʌp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'coat'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"coat", pos:"n", ipa:"koʊt"} ] }
  ]},
  332: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'put down' = đặt xuống; 'down' là tiểu từ.", words: [ {w:"put", pos:"v", ipa:"pʊt"}, {w:"down", pos:"adv", ipa:"daʊn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'her' + danh từ chính 'bag'.", words: [ {w:"her", pos:"det", ipa:"hər"}, {w:"bag", pos:"n", ipa:"bæɡ"} ] }
  ]},
  333: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'opens', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"opens", pos:"v", ipa:"ˈəʊ.pənz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'her' + danh từ chính 'bag'.", words: [ {w:"her", pos:"det", ipa:"hə"}, {w:"bag", pos:"n", ipa:"bæɡ"} ] }
  ]},
  334: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'search' + giới từ 'for' (search for sth = tìm kiếm).", words: [ {w:"search", pos:"v", ipa:"sɜːrtʃ"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'file'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"file", pos:"n", ipa:"faɪl"} ] }
  ]},
  335: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'find' (tìm thấy).", words: [ {w:"find", pos:"v", ipa:"faɪnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'right' (đúng) + danh từ chính 'file'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"right", pos:"adj", ipa:"raɪt"}, {w:"file", pos:"n", ipa:"faɪl"} ] }
  ]},
  336: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'lose' (làm mất).", words: [ {w:"lose", pos:"v", ipa:"luːz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'an' (trước nguyên âm) + tính từ 'important' + danh từ chính 'file'.", words: [ {w:"an", pos:"det", ipa:"æn"}, {w:"important", pos:"adj", ipa:"ɪmˈpɔːrtənt"}, {w:"file", pos:"n", ipa:"faɪl"} ] }
  ]},
  337: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'talk' + giới từ 'to' (talk to sb = nói chuyện với ai).", words: [ {w:"talk", pos:"v", ipa:"tɔːk"}, {w:"to", pos:"prep", ipa:"tuː"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'boss'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"boss", pos:"n", ipa:"bɒs"} ] }
  ]},
  338: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"ai"} ] },
    { role: "V", note: "Động từ (verb) - 'email' dùng như động từ (gửi email cho ai).", words: [ {w:"email", pos:"v", ipa:"ˈiːmeɪl"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'manager'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"manager", pos:"n", ipa:"ˈmænɪdʒər"} ] }
  ]},
  339: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'meet' + giới từ 'with' (meet with sb = gặp để bàn công việc).", words: [ {w:"meet", pos:"v", ipa:"miːt"}, {w:"with", pos:"prep", ipa:"wɪð"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'boss'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"boss", pos:"n", ipa:"bɒs"} ] }
  ]},
  340: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'praise' (khen ngợi).", words: [ {w:"praise", pos:"v", ipa:"preɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + tính từ 'hard' + danh từ chính 'work' (hard work = sự chăm chỉ).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"hard", pos:"adj", ipa:"hɑːrd"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  341: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'start' (bắt đầu).", words: [ {w:"start", pos:"v", ipa:"stɑːrt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'night' (bổ nghĩa) + danh từ chính 'shift'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"night", pos:"n", ipa:"naɪt"}, {w:"shift", pos:"n", ipa:"ʃɪft"} ] }
  ]},
  342: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'end' (kết thúc).", words: [ {w:"end", pos:"v", ipa:"ɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'work' (bổ nghĩa) + danh từ chính 'day'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"day", pos:"n", ipa:"deɪ"} ] }
  ]},
  343: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'wash' (rửa).", words: [ {w:"wash", pos:"v", ipa:"wɒʃ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'coffee' (bổ nghĩa) + danh từ số nhiều 'cups'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"coffee", pos:"n", ipa:"ˈkɒfi"}, {w:"cups", pos:"n", ipa:"kʌps"} ] }
  ]},
  344: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'borrow' (mượn; khác 'lend' = cho mượn).", words: [ {w:"borrow", pos:"v", ipa:"ˈbɒroʊ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'pen'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"pen", pos:"n", ipa:"pɛn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'quickly' (quick + -ly).", words: [ {w:"quickly", pos:"adv", ipa:"ˈkwɪkli"} ] }
  ]},
  345: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'lends', mẫu lend sb sth (cho ai mượn cái gì).", words: [ {w:"lends", pos:"v", ipa:"lɛndz"} ] },
    { role: "O", note: "Tân ngữ gián tiếp (indirect object) - cụm danh từ 'his coworker', người được cho mượn.", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"coworker", pos:"n", ipa:"ˈkoʊwɜːrkər"} ] },
    { role: "O", note: "Tân ngữ trực tiếp (direct object) - danh từ không đếm được 'money'.", words: [ {w:"money", pos:"n", ipa:"ˈmʌni"} ] }
  ]},
  346: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'buys', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"buys", pos:"v", ipa:"baɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'lunch'.", words: [ {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'for' + đại từ 'everyone' (buy sth for sb).", words: [ {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"everyone", pos:"pron", ipa:"ˈɛvriwʌn"} ] }
  ]},
  347: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'call' (gọi xe).", words: [ {w:"call", pos:"v", ipa:"kɔːl"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'taxi'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"taxi", pos:"n", ipa:"ˈtæksi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now'.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  348: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'book' (đặt trước).", words: [ {w:"book", pos:"v", ipa:"bʊk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'work' (bổ nghĩa) + danh từ chính 'trip' (work trip = chuyến công tác).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"trip", pos:"n", ipa:"trɪp"} ] }
  ]},
  349: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'pack' (xếp đồ vào túi).", words: [ {w:"pack", pos:"v", ipa:"pæk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'work' (bổ nghĩa) + danh từ chính 'bag'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"bag", pos:"n", ipa:"bæɡ"} ] }
  ]},
  350: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'carry' (khiêng, mang).", words: [ {w:"carry", pos:"v", ipa:"ˈkæri"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'heavy' + danh từ số nhiều 'boxes' (box → boxes).", words: [ {w:"heavy", pos:"adj", ipa:"ˈhɛvi"}, {w:"boxes", pos:"n", ipa:"ˈbɒksɪz"} ] }
  ]},
  351: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'lifts' (nâng), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"lifts", pos:"v", ipa:"lɪfts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'heavy' + danh từ số nhiều 'boxes'.", words: [ {w:"heavy", pos:"adj", ipa:"ˈhɛvi"}, {w:"boxes", pos:"n", ipa:"ˈbɒksɪz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ tần suất 'daily'.", words: [ {w:"daily", pos:"adv", ipa:"ˈdeɪli"} ] }
  ]},
  352: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'loads' (chất hàng), thêm -s vì ngôi thứ ba số ít (load sth onto sth).", words: [ {w:"loads", pos:"v", ipa:"loʊdz"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'boxes'.", words: [ {w:"boxes", pos:"n", ipa:"ˈbɑksɪz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ hướng, 'onto' (lên trên) + cụm danh từ 'the delivery truck'.", words: [ {w:"onto", pos:"prep", ipa:"ˈɑntu"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"delivery", pos:"n", ipa:"dɪˈlɪvəri"}, {w:"truck", pos:"n", ipa:"trʌk"} ] }
  ]},
  353: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'unload' (dỡ hàng; tiền tố un- = ngược lại của 'load').", words: [ {w:"unload", pos:"v", ipa:"ʌnˈloʊd"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'boxes'.", words: [ {w:"boxes", pos:"n", ipa:"ˈbɒksɪz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'at work'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  354: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'sweep' (quét).", words: [ {w:"sweep", pos:"v", ipa:"swiːp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' (/ði/) + danh từ 'office' (bổ nghĩa) + danh từ chính 'floor'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"}, {w:"floor", pos:"n", ipa:"flɔːr"} ] }
  ]},
  355: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'mop' (lau sàn).", words: [ {w:"mop", pos:"v", ipa:"mɒp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'store' (bổ nghĩa) + danh từ chính 'floor'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"store", pos:"n", ipa:"stɔːr"}, {w:"floor", pos:"n", ipa:"flɔːr"} ] }
  ]},
  356: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'empty' dùng như động từ (đổ, làm rỗng).", words: [ {w:"empty", pos:"v", ipa:"ˈɛmpti"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'trash' (bổ nghĩa) + danh từ chính 'can' (trash can = thùng rác).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"trash", pos:"n", ipa:"træʃ"}, {w:"can", pos:"n", ipa:"kæn"} ] }
  ]},
  357: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'waters' (tưới nước), 'water' dùng như động từ, thêm -s.", words: [ {w:"waters", pos:"v", ipa:"ˈwɔːtərz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' (/ði/) + danh từ 'office' (bổ nghĩa) + danh từ số nhiều 'plants'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"}, {w:"plants", pos:"n", ipa:"plænts"} ] }
  ]},
  358: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃi"} ] },
    { role: "V", note: "Động từ (verb) - 'waters' (tưới), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"waters", pos:"v", ipa:"ˈwɔtərz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ số nhiều 'plants'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"plants", pos:"n", ipa:"plænts"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - mệnh đề thời gian, liên từ 'before' + 'everyone arrives'; 'everyone' là số ít nên 'arrives' thêm -s.", words: [ {w:"before", pos:"conj", ipa:"bɪˈfɔr"}, {w:"everyone", pos:"pron", ipa:"ˈevriˌwʌn"}, {w:"arrives", pos:"v", ipa:"əˈraɪvz"} ] }
  ]},
  359: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'open' (mở cửa).", words: [ {w:"open", pos:"v", ipa:"ˈoʊpən"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'shop'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"shop", pos:"n", ipa:"ʃɒp"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'early'.", words: [ {w:"early", pos:"adv", ipa:"ˈɜːrli"} ] }
  ]},
  360: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'close' (đóng cửa).", words: [ {w:"close", pos:"v", ipa:"kloʊz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'shop'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"shop", pos:"n", ipa:"ʃɒp"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'late'.", words: [ {w:"late", pos:"adv", ipa:"leɪt"} ] }
  ]},
  361: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'sell' (bán).", words: [ {w:"sell", pos:"v", ipa:"sɛl"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ số nhiều 'goods' (hàng hóa, luôn số nhiều).", words: [ {w:"goods", pos:"n", ipa:"ɡʊdz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ 'at work'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  362: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'count' (đếm).", words: [ {w:"count", pos:"v", ipa:"kaʊnt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ không đếm được 'cash' (tiền mặt).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"cash", pos:"n", ipa:"kæʃ"} ] }
  ]},
  363: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'pays', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"pays", pos:"v", ipa:"peɪz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'water' (bổ nghĩa) + danh từ chính 'bill' (hóa đơn).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"water", pos:"n", ipa:"ˈwɔːtər"}, {w:"bill", pos:"n", ipa:"bɪl"} ] }
  ]},
  364: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She'.", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'collects' (thu), thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"collects", pos:"v", ipa:"kəˈlɛkts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'payment' (khoản thanh toán).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"payment", pos:"n", ipa:"ˈpeɪmənt"} ] }
  ]},
  365: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'serve' (phục vụ).", words: [ {w:"serve", pos:"v", ipa:"sɜːrv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + số thứ tự 'first' + danh từ chính 'customer' (số thứ tự luôn đi với 'the').", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"first", pos:"adj", ipa:"fɜːrst"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] }
  ]},
  366: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'greet' (chào).", words: [ {w:"greet", pos:"v", ipa:"ɡriːt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + 'first' + danh từ chính 'customer'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"first", pos:"adj", ipa:"fɜːrst"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] }
  ]},
  367: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'thank' (cảm ơn).", words: [ {w:"thank", pos:"v", ipa:"θæŋk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'last' (cuối cùng) + danh từ chính 'customer'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"last", pos:"adj", ipa:"læst"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] }
  ]},
  368: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'help' (giúp).", words: [ {w:"help", pos:"v", ipa:"hɛlp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'an' (trước 'old') + tính từ 'old' (lớn tuổi) + danh từ chính 'customer'.", words: [ {w:"an", pos:"det", ipa:"æn"}, {w:"old", pos:"adj", ipa:"oʊld"}, {w:"customer", pos:"n", ipa:"ˈkʌstəmər"} ] }
  ]},
  369: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'serves', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"serves", pos:"v", ipa:"sɜːvz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'customer'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"customer", pos:"n", ipa:"ˈkʌs.tə.mə"} ] }
  ]},
  370: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'answer' (trả lời, nghe máy).", words: [ {w:"answer", pos:"v", ipa:"ˈɑːnsər"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'work' (bổ nghĩa) + danh từ chính 'call'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"call", pos:"n", ipa:"kɔːl"} ] }
  ]},
  371: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"ai"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'hang up' = cúp máy; 'up' là tiểu từ.", words: [ {w:"hang", pos:"v", ipa:"hæŋ"}, {w:"up", pos:"adv", ipa:"ʌp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'phone'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"phone", pos:"n", ipa:"foʊn"} ] }
  ]},
  372: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'dial' (quay số).", words: [ {w:"dial", pos:"v", ipa:"ˈdaɪ.əl"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + sở hữu cách 'client's' + 'phone' (bổ nghĩa) + danh từ chính 'number'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"client's", pos:"n", ipa:"ˈklaɪ.ənts"}, {w:"phone", pos:"n", ipa:"fəʊn"}, {w:"number", pos:"n", ipa:"ˈnʌm.bə"} ] }
  ]},
  373: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'leave' (để lại) trong cụm 'leave a message'.", words: [ {w:"leave", pos:"v", ipa:"liːv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'voice' (bổ nghĩa) + danh từ chính 'message'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"voice", pos:"n", ipa:"vɔɪs"}, {w:"message", pos:"n", ipa:"ˈmɛsɪdʒ"} ] }
  ]},
  374: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'checks', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"checks", pos:"v", ipa:"tʃɛks"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'his' + danh từ ghép 'voicemail' (hộp thư thoại).", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"voicemail", pos:"n", ipa:"vɔɪsmeɪl"} ] }
  ]},
  375: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'prepare' (chuẩn bị).", words: [ {w:"prepare", pos:"v", ipa:"prɪˈpɛr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'daily' + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"daily", pos:"adj", ipa:"ˈdeɪli"}, {w:"report", pos:"n", ipa:"rɪˈpɔːrt"} ] }
  ]},
  376: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'send' (gửi).", words: [ {w:"send", pos:"v", ipa:"sɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'weekly' + danh từ chính 'report'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"weekly", pos:"adj", ipa:"ˈwiːkli"}, {w:"report", pos:"n", ipa:"rɪˈpɔːrt"} ] }
  ]},
  377: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"ai"} ] },
    { role: "V", note: "Động từ (verb) - 'check' (kiểm tra).", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + tính từ 'daily' + danh từ số nhiều 'tasks'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"daily", pos:"adj", ipa:"ˈdeɪli"}, {w:"tasks", pos:"n", ipa:"tæsks"} ] }
  ]},
  378: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'finish' (hoàn thành).", words: [ {w:"finish", pos:"v", ipa:"ˈfɪn.ɪʃ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'their' + tính từ 'daily' + danh từ số nhiều 'tasks'.", words: [ {w:"their", pos:"det", ipa:"ðeə"}, {w:"daily", pos:"adj", ipa:"ˈdeɪ.li"}, {w:"tasks", pos:"n", ipa:"tɑːsks"} ] }
  ]},
  379: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He'.", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'starts', thêm -s vì chủ ngữ ngôi thứ ba số ít.", words: [ {w:"starts", pos:"v", ipa:"stɑːrts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'his' + tính từ 'daily' + danh từ số nhiều 'tasks'.", words: [ {w:"his", pos:"det", ipa:"hɪz"}, {w:"daily", pos:"adj", ipa:"ˈdeɪli"}, {w:"tasks", pos:"n", ipa:"tæsks"} ] }
  ]},
  380: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'review' (xem lại).", words: [ {w:"review", pos:"v", ipa:"rɪˈvjuː"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'work' (bổ nghĩa) + danh từ số nhiều 'goals'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"goals", pos:"n", ipa:"ɡoʊlz"} ] }
  ]},
  381: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'set' trong cụm 'set a goal' (đặt mục tiêu).", words: [ {w:"set", pos:"v", ipa:"sɛt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'new' + danh từ chính 'goal'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"goal", pos:"n", ipa:"ɡoʊl"} ] }
  ]},
  382: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"ai"} ] },
    { role: "V", note: "Động từ (verb) - 'reach' (đạt được), không cần giới từ.", words: [ {w:"reach", pos:"v", ipa:"riːtʃ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'work' (bổ nghĩa) + danh từ chính 'goal'.", words: [ {w:"my", pos:"det", ipa:"mai"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"goal", pos:"n", ipa:"ɡoʊl"} ] }
  ]},
  383: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'track' (theo dõi).", words: [ {w:"track", pos:"v", ipa:"træk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'her' + danh từ 'work' (bổ nghĩa) + danh từ không đếm được 'progress' (tiến độ).", words: [ {w:"her", pos:"det", ipa:"hər"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"progress", pos:"n", ipa:"ˈprɒɡrɛs"} ] }
  ]},
  384: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'improve' (cải thiện).", words: [ {w:"improve", pos:"v", ipa:"ɪmˈpruːv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'work' (bổ nghĩa) + danh từ số nhiều 'skills'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"skills", pos:"n", ipa:"skɪlz"} ] }
  ]},
  385: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'practice' (luyện tập).", words: [ {w:"practice", pos:"v", ipa:"ˈpræktɪs"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'your' + danh từ riêng 'English' (viết hoa, bổ nghĩa) + danh từ số nhiều 'skills'.", words: [ {w:"your", pos:"det", ipa:"jʊr"}, {w:"English", pos:"n", ipa:"ˈɪŋɡlɪʃ"}, {w:"skills", pos:"n", ipa:"skɪlz"} ] }
  ]},
  386: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'read' (đọc).", words: [ {w:"read", pos:"v", ipa:"riːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'book'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"book", pos:"n", ipa:"bʊk"} ] }
  ]},
  387: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'watch' (xem).", words: [ {w:"watch", pos:"v", ipa:"wɒtʃ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'training' (bổ nghĩa) + danh từ chính 'video'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"training", pos:"n", ipa:"ˈtreɪnɪŋ"}, {w:"video", pos:"n", ipa:"ˈvɪdioʊ"} ] }
  ]},
  388: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'join' (tham gia).", words: [ {w:"join", pos:"v", ipa:"dʒɔɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'work' (bổ nghĩa) + danh từ chính 'chat'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"chat", pos:"n", ipa:"tʃæt"} ] }
  ]},
  389: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'leave' (rời khỏi).", words: [ {w:"leave", pos:"v", ipa:"liːv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'work' (bổ nghĩa) + danh từ chính 'chat'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"chat", pos:"n", ipa:"tʃæt"} ] }
  ]},
  390: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'mute' (tắt tiếng).", words: [ {w:"mute", pos:"v", ipa:"mjuːt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'work' (bổ nghĩa) + danh từ chính 'chat'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"chat", pos:"n", ipa:"tʃæt"} ] }
  ]},
  391: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'read' (đọc).", words: [ {w:"read", pos:"v", ipa:"riːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'group' (bổ nghĩa) + danh từ chính 'chat'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"group", pos:"n", ipa:"ɡruːp"}, {w:"chat", pos:"n", ipa:"tʃæt"} ] }
  ]},
  392: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'sign in' = ký tên/chấm công vào; 'in' là tiểu từ.", words: [ {w:"sign", pos:"v", ipa:"saɪn"}, {w:"in", pos:"adv", ipa:"ɪn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'for' + danh từ 'work' (để vào làm).", words: [ {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  393: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'sign out' = chấm công ra; 'out' là tiểu từ.", words: [ {w:"sign", pos:"v", ipa:"saɪn"}, {w:"out", pos:"adv", ipa:"aʊt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'of' + danh từ 'work' (sign out of sth = đăng xuất khỏi).", words: [ {w:"of", pos:"prep", ipa:"ʌv"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  394: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - cụm 'badge in' = quẹt thẻ vào; 'badge' dùng như động từ, 'in' là tiểu từ.", words: [ {w:"badge", pos:"v", ipa:"bædʒ"}, {w:"in", pos:"adv", ipa:"ɪn"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ giờ, 'at' + số giờ 'nine'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"nine", pos:"n", ipa:"naɪn"} ] }
  ]},
  395: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'attend' (tham dự).", words: [ {w:"attend", pos:"v", ipa:"əˈtɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'staff' (bổ nghĩa) + danh từ chính 'party'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"staff", pos:"n", ipa:"stæf"}, {w:"party", pos:"n", ipa:"ˈpɑːrti"} ] }
  ]},
  396: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'plan' (lên kế hoạch).", words: [ {w:"plan", pos:"v", ipa:"plæn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' (/ði/) + danh từ 'office' (bổ nghĩa) + danh từ chính 'party'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"}, {w:"party", pos:"n", ipa:"ˈpɑːrti"} ] }
  ]},
  397: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'host' (tổ chức, làm chủ tiệc).", words: [ {w:"host", pos:"v", ipa:"hoʊst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'team' (bổ nghĩa) + danh từ chính 'lunch'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"team", pos:"n", ipa:"tiːm"}, {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] }
  ]},
  398: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'join' (tham gia).", words: [ {w:"join", pos:"v", ipa:"dʒɔɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'team' (bổ nghĩa) + danh từ chính 'lunch'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"team", pos:"n", ipa:"tiːm"}, {w:"lunch", pos:"n", ipa:"lʌntʃ"} ] }
  ]},
  399: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'help' (giúp).", words: [ {w:"help", pos:"v", ipa:"hɛlp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'tired' + danh từ chính 'coworker'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"tired", pos:"adj", ipa:"ˈtaɪərd"}, {w:"coworker", pos:"n", ipa:"ˈkoʊwɜːrkər"} ] }
  ]},
  400: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"ai"} ] },
    { role: "V", note: "Động từ (verb) - 'comfort' (an ủi).", words: [ {w:"comfort", pos:"v", ipa:"ˈkʌmfərt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'sad' + danh từ chính 'coworker'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"sad", pos:"adj", ipa:"sæd"}, {w:"coworker", pos:"n", ipa:"ˈkoʊwɜːrkər"} ] }
  ]},
  401: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'congratulate' (chúc mừng); cấu trúc congratulate sb ON sth.", words: [ {w:"congratulate", pos:"v", ipa:"kənˈɡrætʃəleɪt"} ] },
    { role: "O", note: "Tân ngữ (object) - đại từ tân ngữ 'her' (cô ấy).", words: [ {w:"her", pos:"pron", ipa:"hɜːr"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ lý do, 'on' + 'her' (của cô ấy) + tính từ 'new' + danh từ chính 'job'.", words: [ {w:"on", pos:"prep", ipa:"ɒn"}, {w:"her", pos:"det", ipa:"hɜːr"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  402: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi 3 số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'support' thêm -s vì chủ ngữ 'She' (hỗ trợ).", words: [ {w:"supports", pos:"v", ipa:"səˈpɔːrts"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'her' (của cô ấy) + danh từ chính 'team'.", words: [ {w:"her", pos:"det", ipa:"hɜːr"}, {w:"team", pos:"n", ipa:"tiːm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'at' + danh từ 'work' (at work = ở chỗ làm, không mạo từ).", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  403: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'worry' + giới từ 'about' (worry about sth = lo lắng về).", words: [ {w:"worry", pos:"v", ipa:"ˈwʌri"}, {w:"about", pos:"prep", ipa:"əˈbaʊt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'job'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  404: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"ai"} ] },
    { role: "V", note: "Động từ (verb) - 'enjoy' (thích, tận hưởng).", words: [ {w:"enjoy", pos:"v", ipa:"ɪnˈdʒɔɪ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + tính từ 'daily' (hằng ngày) + danh từ chính 'tasks' (số nhiều).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"daily", pos:"adj", ipa:"ˈdeɪli"}, {w:"tasks", pos:"n", ipa:"tæsks"} ] }
  ]},
  405: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'dislike' (không thích) = tiền tố dis- + like.", words: [ {w:"dislike", pos:"v", ipa:"dɪsˈlaɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' (/ði/ trước nguyên âm) + tính từ 'early' + danh từ chính 'shift' (ca làm).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"early", pos:"adj", ipa:"ˈɜːrli"}, {w:"shift", pos:"n", ipa:"ʃɪft"} ] }
  ]},
  406: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'prefer' (thích hơn).", words: [ {w:"prefer", pos:"v", ipa:"prɪˈfɜːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'late' (muộn) + danh từ chính 'shift'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"late", pos:"adj", ipa:"leɪt"}, {w:"shift", pos:"n", ipa:"ʃɪft"} ] }
  ]},
  407: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'trust' (tin tưởng).", words: [ {w:"trust", pos:"v", ipa:"trʌst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + tính từ 'whole' (toàn bộ) + danh từ chính 'team'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"whole", pos:"adj", ipa:"hoʊl"}, {w:"team", pos:"n", ipa:"tiːm"} ] }
  ]},
  408: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"ai"} ] },
    { role: "V", note: "Động từ (verb) - 'respect' (tôn trọng).", words: [ {w:"respect", pos:"v", ipa:"rɪˈspɛkt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + tính từ 'new' + danh từ chính 'boss'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"boss", pos:"n", ipa:"bɒs"} ] }
  ]},
  409: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'admire' (ngưỡng mộ).", words: [ {w:"admire", pos:"v", ipa:"ədˈmaɪər"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'her' (của cô ấy) + tính từ 'hard' + danh từ chính 'work' (hard work = sự chăm chỉ).", words: [ {w:"her", pos:"det", ipa:"hər"}, {w:"hard", pos:"adj", ipa:"hɑːrd"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  410: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"ai"} ] },
    { role: "V", note: "Động từ (verb) - 'impress' (gây ấn tượng với ai, không cần giới từ).", words: [ {w:"impress", pos:"v", ipa:"ɪmˈprɛs"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + tính từ 'new' + danh từ chính 'boss'.", words: [ {w:"my", pos:"det", ipa:"mai"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"boss", pos:"n", ipa:"bɒs"} ] }
  ]},
  411: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'call in' (a favor) = nhờ ai giúp lại; 'in' là tiểu từ.", words: [ {w:"call", pos:"v", ipa:"kɔːl"}, {w:"in", pos:"adv", ipa:"ɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'favor' (ân huệ, việc nhờ).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"favor", pos:"n", ipa:"ˈfeɪvər"} ] }
  ]},
  412: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'do' (làm); cụm cố định do a favor = giúp một việc.", words: [ {w:"do", pos:"v", ipa:"duː"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'small' + danh từ chính 'favor'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"small", pos:"adj", ipa:"smɔːl"}, {w:"favor", pos:"n", ipa:"ˈfeɪvər"} ] }
  ]},
  413: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'offer' (đề nghị, mời).", words: [ {w:"offer", pos:"v", ipa:"ˈɒfər"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'help' (sự giúp đỡ).", words: [ {w:"help", pos:"n", ipa:"hɛlp"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'to' + đại từ 'others' (offer sth to sb = đề nghị cái gì cho ai).", words: [ {w:"to", pos:"prep", ipa:"tuː"}, {w:"others", pos:"pron", ipa:"ˈʌðərz"} ] }
  ]},
  414: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'start' (bắt đầu, mở).", words: [ {w:"start", pos:"v", ipa:"stɑːrt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + tính từ 'own' (riêng) + danh từ chính 'business' (my own + N = của riêng tôi).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"own", pos:"adj", ipa:"oʊn"}, {w:"business", pos:"n", ipa:"ˈbɪznəs"} ] }
  ]},
  415: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi 3 số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'grow' thêm -s vì chủ ngữ 'She' (phát triển).", words: [ {w:"grows", pos:"v", ipa:"ɡroʊz"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'her' + tính từ 'small' + danh từ chính 'business'.", words: [ {w:"her", pos:"det", ipa:"hɜːr"}, {w:"small", pos:"adj", ipa:"smɔːl"}, {w:"business", pos:"n", ipa:"ˈbɪznəs"} ] }
  ]},
  416: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'manage' (quản lý).", words: [ {w:"manage", pos:"v", ipa:"ˈmænɪdʒ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'busy' (đông khách) + danh từ chính 'restaurant'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"busy", pos:"adj", ipa:"ˈbɪzi"}, {w:"restaurant", pos:"n", ipa:"ˈrɛstrɒnt"} ] }
  ]},
  417: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'open' (mở).", words: [ {w:"open", pos:"v", ipa:"ˈoʊpən"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'new' + danh từ chính 'branch' (chi nhánh).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"branch", pos:"n", ipa:"bræntʃ"} ] }
  ]},
  418: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'work' (làm việc), nội động từ.", words: [ {w:"work", pos:"v", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm 'part time' chỉ cách thức (bán thời gian), tính từ 'part' + danh từ 'time'.", words: [ {w:"part", pos:"adj", ipa:"pɑːrt"}, {w:"time", pos:"n", ipa:"taɪm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now'.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  419: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'work' (làm việc), nội động từ.", words: [ {w:"work", pos:"v", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm 'full time' chỉ cách thức (toàn thời gian), tính từ 'full' + danh từ 'time'.", words: [ {w:"full", pos:"adj", ipa:"fʊl"}, {w:"time", pos:"n", ipa:"taɪm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now'.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  420: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'freelance' (làm tự do), nội động từ.", words: [ {w:"freelance", pos:"v", ipa:"ˈfriːlæns"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'on' + 'the' + danh từ 'weekend' (on the weekend = vào cuối tuần).", words: [ {w:"on", pos:"prep", ipa:"ɒn"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"weekend", pos:"n", ipa:"ˈwiːkɛnd"} ] }
  ]},
  421: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'work' (làm); work + số việc = làm mấy công việc.", words: [ {w:"work", pos:"v", ipa:"wɜːrk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, số từ 'two' + danh từ chính 'jobs' (số nhiều).", words: [ {w:"two", pos:"det", ipa:"tuː"}, {w:"jobs", pos:"n", ipa:"dʒɒbz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now'.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  422: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'check' (kiểm tra).", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'job' (bổ nghĩa) + danh từ chính 'listing' (tin đăng).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"job", pos:"n", ipa:"dʒɒb"}, {w:"listing", pos:"n", ipa:"ˈlɪstɪŋ"} ] }
  ]},
  423: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"ai"} ] },
    { role: "V", note: "Động từ (verb) - 'read' (đọc).", words: [ {w:"read", pos:"v", ipa:"riːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'job' (bổ nghĩa) + danh từ chính 'ad' (quảng cáo, viết tắt của advertisement).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"job", pos:"n", ipa:"dʒɒb"}, {w:"ad", pos:"n", ipa:"æd"} ] }
  ]},
  424: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'apply' + giới từ 'for' (apply for a job = nộp đơn xin việc).", words: [ {w:"apply", pos:"v", ipa:"əˈplaɪ"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, số từ 'two' + danh từ chính 'jobs' (số nhiều).", words: [ {w:"two", pos:"det", ipa:"tuː"}, {w:"jobs", pos:"n", ipa:"dʒɒbz"} ] }
  ]},
  425: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'get' (nhận được).", words: [ {w:"get", pos:"v", ipa:"ɡɛt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'no' (không có… nào) + danh từ chính 'response' (phản hồi).", words: [ {w:"no", pos:"det", ipa:"noʊ"}, {w:"response", pos:"n", ipa:"rɪˈspɒns"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ 'yet' (vẫn chưa), thường đứng cuối câu phủ định.", words: [ {w:"yet", pos:"adv", ipa:"jɛt"} ] }
  ]},
  426: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'practice' (luyện tập), nội động từ.", words: [ {w:"practice", pos:"v", ipa:"ˈpræktɪs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + 'the' (/ði/) + danh từ 'interview'.", words: [ {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"the", pos:"det", ipa:"ði"}, {w:"interview", pos:"n", ipa:"ˈɪntərvjuː"} ] }
  ]},
  427: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"ai"} ] },
    { role: "V", note: "Động từ (verb) - 'wear' (mặc, đeo).", words: [ {w:"wear", pos:"v", ipa:"wɛr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'suit' (bộ vest).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"suit", pos:"n", ipa:"suːt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'today'.", words: [ {w:"today", pos:"adv", ipa:"təˈdeɪ"} ] }
  ]},
  428: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'arrive' (đến), nội động từ.", words: [ {w:"arrive", pos:"v", ipa:"əˈraɪv"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'early' (sớm).", words: [ {w:"early", pos:"adv", ipa:"ˈɜːrli"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + 'the' (/ði/) + danh từ 'interview'.", words: [ {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"the", pos:"det", ipa:"ði"}, {w:"interview", pos:"n", ipa:"ˈɪntərvjuː"} ] }
  ]},
  429: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'answer' (trả lời).", words: [ {w:"answer", pos:"v", ipa:"ˈɑːnsər"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'every' (mọi) + danh từ số ít 'question'.", words: [ {w:"every", pos:"det", ipa:"ˈɛvri"}, {w:"question", pos:"n", ipa:"ˈkwɛstʃən"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'well' (tốt), đứng sau tân ngữ.", words: [ {w:"well", pos:"adv", ipa:"wɛl"} ] }
  ]},
  430: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'get' (nhận được); get the job = được nhận vào làm.", words: [ {w:"get", pos:"v", ipa:"ɡɛt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'job'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"job", pos:"n", ipa:"dʒɒb"} ] }
  ]},
  431: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"ai"} ] },
    { role: "V", note: "Động từ (verb) - 'start' (bắt đầu); hiện tại đơn dùng cho lịch đã định.", words: [ {w:"start", pos:"v", ipa:"stɑːrt"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'work' (công việc, không mạo từ).", words: [ {w:"work", pos:"n", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm danh từ chỉ thời gian, 'next' + danh từ 'week' (không dùng giới từ trước 'next').", words: [ {w:"next", pos:"adj", ipa:"nɛkst"}, {w:"week", pos:"n", ipa:"wiːk"} ] }
  ]},
  432: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'sign' (ký).", words: [ {w:"sign", pos:"v", ipa:"saɪn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'contract' (hợp đồng).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"contract", pos:"n", ipa:"ˈkɒntrækt"} ] }
  ]},
  433: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'read' (đọc).", words: [ {w:"read", pos:"v", ipa:"riːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'whole' (toàn bộ) + danh từ chính 'contract'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"whole", pos:"adj", ipa:"hoʊl"}, {w:"contract", pos:"n", ipa:"ˈkɒntrækt"} ] }
  ]},
  434: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'plan' (lên kế hoạch).", words: [ {w:"plan", pos:"v", ipa:"plæn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'week'.", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"week", pos:"n", ipa:"wiːk"} ] }
  ]},
  435: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"ai"} ] },
    { role: "V", note: "Động từ (verb) - 'check' (kiểm tra).", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'work' (bổ nghĩa) + danh từ chính 'calendar' (lịch).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"calendar", pos:"n", ipa:"ˈkælɪndər"} ] }
  ]},
  436: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'add' (thêm).", words: [ {w:"add", pos:"v", ipa:"æd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'new' + danh từ chính 'meeting'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  437: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'change' (thay đổi).", words: [ {w:"change", pos:"v", ipa:"tʃeɪndʒ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'time'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]},
  438: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'listen' + giới từ 'to' (listen to sb = lắng nghe ai).", words: [ {w:"listen", pos:"v", ipa:"ˈlɪsən"}, {w:"to", pos:"prep", ipa:"tuː"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'boss'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"boss", pos:"n", ipa:"bɒs"} ] }
  ]},
  439: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'follow' (làm theo).", words: [ {w:"follow", pos:"v", ipa:"ˈfɒloʊ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + sở hữu cách 'boss's' (của sếp, đọc /ɪz/) + danh từ chính 'orders' (chỉ đạo).", words: [ {w:"my", pos:"det", ipa:"maɪ"}, {w:"boss's", pos:"n", ipa:"ˈbɒsɪz"}, {w:"orders", pos:"n", ipa:"ˈɔːrdərz"} ] }
  ]},
  440: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"ai"} ] },
    { role: "V", note: "Động từ (verb) - 'disagree' + giới từ 'with' (disagree with sb = không đồng ý với ai).", words: [ {w:"disagree", pos:"v", ipa:"ˌdɪsəˈɡriː"}, {w:"with", pos:"prep", ipa:"wɪð"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'boss'.", words: [ {w:"my", pos:"det", ipa:"mai"}, {w:"boss", pos:"n", ipa:"bɒs"} ] }
  ]},
  441: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'agree' + giới từ 'with' (agree with sth = đồng ý với).", words: [ {w:"agree", pos:"v", ipa:"əˈɡriː"}, {w:"with", pos:"prep", ipa:"wɪð"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'plan'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"plan", pos:"n", ipa:"plæn"} ] }
  ]},
  442: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'give' (đưa ra); give an update = báo cập nhật.", words: [ {w:"give", pos:"v", ipa:"ɡɪv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'work' (bổ nghĩa) + danh từ chính 'update'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"update", pos:"n", ipa:"ʌpˈdeɪt"} ] }
  ]},
  443: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'give' (đưa ra).", words: [ {w:"give", pos:"v", ipa:"ɡɪv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'clear' (rõ ràng) + danh từ chính 'instructions' (số nhiều, không mạo từ).", words: [ {w:"clear", pos:"adj", ipa:"klɪr"}, {w:"instructions", pos:"n", ipa:"ɪnˈstrʌkʃənz"} ] }
  ]},
  444: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'follow' (làm theo).", words: [ {w:"follow", pos:"v", ipa:"ˈfɒloʊ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'clear' + danh từ chính 'instructions' (số nhiều).", words: [ {w:"clear", pos:"adj", ipa:"klɪr"}, {w:"instructions", pos:"n", ipa:"ɪnˈstrʌkʃənz"} ] }
  ]},
  445: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'give' (đưa ra).", words: [ {w:"give", pos:"v", ipa:"ɡɪv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'useful' (hữu ích) + danh từ không đếm được 'feedback'.", words: [ {w:"useful", pos:"adj", ipa:"ˈjuːsfəl"}, {w:"feedback", pos:"n", ipa:"ˈfiːdbæk"} ] }
  ]},
  446: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'type' (gõ, đánh máy).", words: [ {w:"type", pos:"v", ipa:"taɪp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'work' (bổ nghĩa) + danh từ chính 'email' ('a' vì 'work' bắt đầu bằng phụ âm).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"email", pos:"n", ipa:"ˈiːmeɪl"} ] }
  ]},
  447: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'proofread' (soát lỗi).", words: [ {w:"proofread", pos:"v", ipa:"ˈpruːfriːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'her' + danh từ 'work' (bổ nghĩa) + danh từ chính 'email'.", words: [ {w:"her", pos:"det", ipa:"hər"}, {w:"work", pos:"n", ipa:"wɜːrk"}, {w:"email", pos:"n", ipa:"ˈiːmeɪl"} ] }
  ]},
  448: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'send' (gửi).", words: [ {w:"send", pos:"v", ipa:"sɛnd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' (/ði/ trước nguyên âm) + danh từ chính 'email'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"email", pos:"n", ipa:"ˈiːmeɪl"} ] }
  ]},
  449: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'print' (in).", words: [ {w:"print", pos:"v", ipa:"prɪnt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'agenda' (chương trình).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"agenda", pos:"n", ipa:"əˈdʒɛndə"} ] }
  ]},
  450: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'make' (lập, làm ra).", words: [ {w:"make", pos:"v", ipa:"meɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ 'meeting' (bổ nghĩa) + danh từ chính 'agenda'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"}, {w:"agenda", pos:"n", ipa:"əˈdʒɛndə"} ] }
  ]},
  451: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"ai"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ tần suất 'always', đứng TRƯỚC động từ thường.", words: [ {w:"always", pos:"adv", ipa:"ˈɔːlweɪz"} ] },
    { role: "V", note: "Động từ (verb) - 'bring' (mang theo).", words: [ {w:"bring", pos:"v", ipa:"brɪŋ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'laptop'.", words: [ {w:"my", pos:"det", ipa:"mai"}, {w:"laptop", pos:"n", ipa:"ˈlæptɒp"} ] }
  ]},
  452: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'share' (chia sẻ).", words: [ {w:"share", pos:"v", ipa:"ʃɛr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' (/ði/) + danh từ 'office' (bổ nghĩa) + danh từ chính 'wifi'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"}, {w:"wifi", pos:"n", ipa:"ˈwaɪfaɪ"} ] }
  ]},
  453: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'borrow' (mượn).", words: [ {w:"borrow", pos:"v", ipa:"ˈbɒroʊ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'charger' (cục sạc).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"charger", pos:"n", ipa:"ˈtʃɑːrdʒər"} ] }
  ]},
  454: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'clean' (vệ sinh, lau chùi).", words: [ {w:"clean", pos:"v", ipa:"kliːn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'coffee' (bổ nghĩa) + danh từ chính 'machine'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"coffee", pos:"n", ipa:"ˈkɒfi"}, {w:"machine", pos:"n", ipa:"məˈʃiːn"} ] }
  ]},
  455: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'fill' (đổ đầy).", words: [ {w:"fill", pos:"v", ipa:"fɪl"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ 'water' (bổ nghĩa) + danh từ chính 'cooler' (bình nước).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"water", pos:"n", ipa:"ˈwɔːtər"}, {w:"cooler", pos:"n", ipa:"ˈkuːlər"} ] }
  ]},
  456: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'throw away' = vứt bỏ; 'away' là tiểu từ.", words: [ {w:"throw", pos:"v", ipa:"θroʊ"}, {w:"away", pos:"adv", ipa:"əˈweɪ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, tính từ 'old' + danh từ chính 'papers' (giấy tờ, số nhiều).", words: [ {w:"old", pos:"adj", ipa:"oʊld"}, {w:"papers", pos:"n", ipa:"ˈpeɪpərz"} ] }
  ]},
  457: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'recycle' (tái chế).", words: [ {w:"recycle", pos:"v", ipa:"riːˈsaɪkəl"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'used' (đã dùng) + danh từ không đếm được 'paper'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"used", pos:"adj", ipa:"juːzd"}, {w:"paper", pos:"n", ipa:"ˈpeɪpər"} ] }
  ]},
  458: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'sit' (ngồi), nội động từ.", words: [ {w:"sit", pos:"v", ipa:"sɪt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, giới từ kép 'next to' (bên cạnh) + đại từ tân ngữ 'him'.", words: [ {w:"next", pos:"prep", ipa:"nɛkst"}, {w:"to", pos:"prep", ipa:"tuː"}, {w:"him", pos:"pron", ipa:"hɪm"} ] }
  ]},
  459: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"ai"} ] },
    { role: "V", note: "Động từ (verb) - 'move' (di chuyển, kéo).", words: [ {w:"move", pos:"v", ipa:"muːv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ chính 'chair'.", words: [ {w:"my", pos:"det", ipa:"mai"}, {w:"chair", pos:"n", ipa:"tʃɛr"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ so sánh hơn 'closer' (gần hơn) = close + -er.", words: [ {w:"closer", pos:"adv", ipa:"ˈkloʊsər"} ] }
  ]},
  460: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"ai"} ] },
    { role: "V", note: "Động từ (verb) - 'adjust' (điều chỉnh).", words: [ {w:"adjust", pos:"v", ipa:"əˈdʒʌst"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'my' + danh từ 'office' (bổ nghĩa) + danh từ chính 'chair'.", words: [ {w:"my", pos:"det", ipa:"mai"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"}, {w:"chair", pos:"n", ipa:"tʃɛr"} ] }
  ]},
  461: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'turn on' = bật; 'on' là tiểu từ.", words: [ {w:"turn", pos:"v", ipa:"tɜːrn"}, {w:"on", pos:"adv", ipa:"ɒn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'light' (đèn).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"light", pos:"n", ipa:"laɪt"} ] }
  ]},
  462: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'turn off' = tắt; 'off' là tiểu từ.", words: [ {w:"turn", pos:"v", ipa:"tɜːrn"}, {w:"off", pos:"adv", ipa:"ɒf"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'light'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"light", pos:"n", ipa:"laɪt"} ] }
  ]},
  463: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'open' (mở, kéo lên).", words: [ {w:"open", pos:"v", ipa:"ˈoʊpən"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'blinds' (rèm, luôn số nhiều).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"blinds", pos:"n", ipa:"blaɪndz"} ] }
  ]},
  464: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - động từ nối (linking verb) 'feel' (cảm thấy), theo sau là tính từ.", words: [ {w:"feel", pos:"v", ipa:"fiːl"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'cold' (lạnh) mô tả chủ ngữ.", words: [ {w:"cold", pos:"adj", ipa:"koʊld"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'at' + danh từ 'work'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  465: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - động từ nối (linking verb) 'feel' (cảm thấy), theo sau là tính từ.", words: [ {w:"feel", pos:"v", ipa:"fiːl"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'hot' (nóng) mô tả chủ ngữ.", words: [ {w:"hot", pos:"adj", ipa:"hɒt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'at' + danh từ 'work'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  466: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'turn up' = vặn to/tăng lên; 'up' là tiểu từ.", words: [ {w:"turn", pos:"v", ipa:"tɜːrn"}, {w:"up", pos:"adv", ipa:"ʌp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'heater' (máy sưởi).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"heater", pos:"n", ipa:"ˈhiːtər"} ] }
  ]},
  467: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'turn on' = bật; 'on' là tiểu từ.", words: [ {w:"turn", pos:"v", ipa:"tɜːrn"}, {w:"on", pos:"adv", ipa:"ɒn"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'fan' (quạt).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"fan", pos:"n", ipa:"fæn"} ] }
  ]},
  468: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'wait' + giới từ 'for' (wait for sth = chờ cái gì).", words: [ {w:"wait", pos:"v", ipa:"weɪt"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' (/ði/ trước nguyên âm) + danh từ chính 'elevator' (thang máy).", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"elevator", pos:"n", ipa:"ˈɛlɪveɪtər"} ] }
  ]},
  469: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - cụm danh từ, 'the' (/ði/) + danh từ chính 'elevator'.", words: [ {w:"The", pos:"det", ipa:"ði"}, {w:"elevator", pos:"n", ipa:"ˈɛləveɪtər"} ] },
    { role: "V", note: "Động từ (verb) - động từ to be 'is' (chủ ngữ số ít).", words: [ {w:"is", pos:"v", ipa:"ɪz"} ] },
    { role: "C", note: "Bổ ngữ (complement) - tính từ 'broken' (bị hỏng), dạng quá khứ phân từ của 'break' dùng như tính từ.", words: [ {w:"broken", pos:"adj", ipa:"ˈbroʊkən"} ] }
  ]},
  470: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'press' (bấm, nhấn).", words: [ {w:"press", pos:"v", ipa:"prɛs"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' (/ði/) + danh từ 'elevator' (bổ nghĩa) + danh từ chính 'button'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"elevator", pos:"n", ipa:"ˈɛlɪveɪtər"}, {w:"button", pos:"n", ipa:"ˈbʌtən"} ] }
  ]},
  471: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'start' (bắt đầu).", words: [ {w:"start", pos:"v", ipa:"stɑːrt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'task' (nhiệm vụ).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"task", pos:"n", ipa:"tæsk"} ] }
  ]},
  472: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'finish' (hoàn thành).", words: [ {w:"finish", pos:"v", ipa:"ˈfɪnɪʃ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'task'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"task", pos:"n", ipa:"tæsk"} ] }
  ]},
  473: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'delay' (trì hoãn).", words: [ {w:"delay", pos:"v", ipa:"dɪˈleɪ"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'new' + danh từ chính 'task'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"new", pos:"adj", ipa:"njuː"}, {w:"task", pos:"n", ipa:"tæsk"} ] }
  ]},
  474: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'skip' (bỏ qua).", words: [ {w:"skip", pos:"v", ipa:"skɪp"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'boring' (nhàm chán, đuôi -ing tả tính chất sự vật) + danh từ chính 'task'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"boring", pos:"adj", ipa:"ˈbɔːrɪŋ"}, {w:"task", pos:"n", ipa:"tæsk"} ] }
  ]},
  475: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'review' (xem lại, duyệt).", words: [ {w:"review", pos:"v", ipa:"rɪˈvjuː"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'her' (của cô ấy) + danh từ chính 'work'.", words: [ {w:"her", pos:"det", ipa:"hər"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  476: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'check' + giới từ 'for' (check for sth = kiểm tra xem có… không).", words: [ {w:"check", pos:"v", ipa:"tʃɛk"}, {w:"for", pos:"prep", ipa:"fɔːr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'any' (bất kỳ) + danh từ chính 'mistakes' (số nhiều).", words: [ {w:"any", pos:"det", ipa:"ˈɛni"}, {w:"mistakes", pos:"n", ipa:"mɪˈsteɪks"} ] }
  ]},
  477: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'smile' + giới từ 'at' (smile at sb = mỉm cười với ai).", words: [ {w:"smile", pos:"v", ipa:"smaɪl"}, {w:"at", pos:"prep", ipa:"æt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'boss'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"boss", pos:"n", ipa:"bɒs"} ] }
  ]},
  478: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'nod' + giới từ 'at' (nod at sb = gật đầu với ai).", words: [ {w:"nod", pos:"v", ipa:"nɒd"}, {w:"at", pos:"prep", ipa:"æt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'boss'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"boss", pos:"n", ipa:"bɒs"} ] }
  ]},
  479: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'wave' + giới từ 'at' (wave at sb = vẫy tay với ai).", words: [ {w:"wave", pos:"v", ipa:"weɪv"}, {w:"at", pos:"prep", ipa:"æt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'our' (của chúng tôi) + danh từ chính 'team'.", words: [ {w:"our", pos:"det", ipa:"ˈaʊr"}, {w:"team", pos:"n", ipa:"tiːm"} ] }
  ]},
  480: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'start' (bắt đầu).", words: [ {w:"start", pos:"v", ipa:"stɑːrt"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'work' (không mạo từ).", words: [ {w:"work", pos:"n", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ giờ, 'at' + số giờ 'seven' (at + giờ).", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"seven", pos:"n", ipa:"ˈsɛvən"} ] }
  ]},
  481: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'finish' (kết thúc).", words: [ {w:"finish", pos:"v", ipa:"ˈfɪnɪʃ"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'work' (không mạo từ).", words: [ {w:"work", pos:"n", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ giờ, 'at' + số giờ 'six'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"six", pos:"n", ipa:"sɪks"} ] }
  ]},
  482: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'work' (làm việc), nội động từ.", words: [ {w:"work", pos:"v", ipa:"wɜːrk"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời điểm kết thúc, 'until' (cho đến) + danh từ 'midnight'.", words: [ {w:"until", pos:"prep", ipa:"ənˈtɪl"}, {w:"midnight", pos:"n", ipa:"ˈmɪdnaɪt"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ tần suất 'sometimes' (thỉnh thoảng), có thể đứng cuối câu.", words: [ {w:"sometimes", pos:"adv", ipa:"ˈsʌmtaɪmz"} ] }
  ]},
  483: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'check' (xem, kiểm tra).", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' (/ði/) + danh từ 'office' (bổ nghĩa) + danh từ chính 'clock'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"}, {w:"clock", pos:"n", ipa:"klɒk"} ] }
  ]},
  484: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'set' (đặt, cài).", words: [ {w:"set", pos:"v", ipa:"sɛt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'an' (trước nguyên âm) + danh từ 'alarm' (bổ nghĩa) + danh từ chính 'clock'.", words: [ {w:"an", pos:"det", ipa:"æn"}, {w:"alarm", pos:"n", ipa:"əˈlɑːrm"}, {w:"clock", pos:"n", ipa:"klɒk"} ] }
  ]},
  485: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - cụm động từ (phrasal verb) 'wake up' = thức dậy; 'up' là tiểu từ.", words: [ {w:"wake", pos:"v", ipa:"weɪk"}, {w:"up", pos:"adv", ipa:"ʌp"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ mục đích, 'for' + danh từ 'work' (để đi làm).", words: [ {w:"for", pos:"prep", ipa:"fɔːr"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  486: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'leave' (rời khỏi).", words: [ {w:"leave", pos:"v", ipa:"liːv"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' (/ði/) + danh từ chính 'office'.", words: [ {w:"the", pos:"det", ipa:"ði"}, {w:"office", pos:"n", ipa:"ˈɒfɪs"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ cách thức 'quietly' (lặng lẽ) = quiet + -ly.", words: [ {w:"quietly", pos:"adv", ipa:"ˈkwaɪətli"} ] }
  ]},
  487: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'say' (nói); say goodbye to sb = chào tạm biệt ai.", words: [ {w:"say", pos:"v", ipa:"seɪ"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'goodbye' (lời tạm biệt).", words: [ {w:"goodbye", pos:"n", ipa:"ɡʊdˈbaɪ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ, 'to' + đại từ 'everyone' (mọi người, động từ đi kèm chia số ít).", words: [ {w:"to", pos:"prep", ipa:"tuː"}, {w:"everyone", pos:"pron", ipa:"ˈɛvriwʌn"} ] }
  ]},
  488: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'wave' (vẫy); wave goodbye = vẫy tay chào tạm biệt.", words: [ {w:"wave", pos:"v", ipa:"weɪv"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ 'goodbye'.", words: [ {w:"goodbye", pos:"n", ipa:"ɡʊdˈbaɪ"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'at' + danh từ 'work'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  489: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'drive' (lái xe).", words: [ {w:"drive", pos:"v", ipa:"draɪv"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ nơi chốn 'home' (drive home, không dùng 'to').", words: [ {w:"home", pos:"adv", ipa:"hoʊm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'after' + danh từ 'work' (sau giờ làm).", words: [ {w:"after", pos:"prep", ipa:"ˈæftər"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  490: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'take' (đi phương tiện); take the bus = đi xe buýt.", words: [ {w:"take", pos:"v", ipa:"teɪk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + tính từ 'same' (cùng, luôn đi với 'the') + danh từ chính 'bus'.", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"same", pos:"adj", ipa:"seɪm"}, {w:"bus", pos:"n", ipa:"bʌs"} ] }
  ]},
  491: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'share' (đi chung, chia sẻ).", words: [ {w:"share", pos:"v", ipa:"ʃɛr"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + danh từ chính 'taxi'.", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"taxi", pos:"n", ipa:"ˈtæksi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ nơi chốn 'home' (về nhà, không dùng 'to').", words: [ {w:"home", pos:"adv", ipa:"hoʊm"} ] }
  ]},
  492: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'check' (xem).", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'time' (check the time = xem giờ).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"time", pos:"n", ipa:"taɪm"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ thời gian 'now'.", words: [ {w:"now", pos:"adv", ipa:"naʊ"} ] }
  ]},
  493: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'He' (ngôi 3 số ít).", words: [ {w:"He", pos:"pron", ipa:"hiː"} ] },
    { role: "V", note: "Động từ (verb) - 'yawn' thêm -s vì chủ ngữ 'He' (ngáp), nội động từ.", words: [ {w:"yawns", pos:"v", ipa:"jɔːnz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + 'the' + danh từ 'meeting'.", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔːr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"meeting", pos:"n", ipa:"ˈmiːtɪŋ"} ] }
  ]},
  494: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'She' (ngôi 3 số ít).", words: [ {w:"She", pos:"pron", ipa:"ʃiː"} ] },
    { role: "V", note: "Động từ (verb) - 'stretch' thêm -es (tận cùng -ch) vì chủ ngữ 'She' (duỗi người).", words: [ {w:"stretches", pos:"v", ipa:"ˈstrɛtʃɪz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ nơi chốn, 'at' + 'her' + danh từ 'desk'.", words: [ {w:"at", pos:"prep", ipa:"æt"}, {w:"her", pos:"det", ipa:"hər"}, {w:"desk", pos:"n", ipa:"dɛsk"} ] }
  ]},
  495: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'I'.", words: [ {w:"I", pos:"pron", ipa:"aɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'eat' (ăn).", words: [ {w:"eat", pos:"v", ipa:"iːt"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'a' + tính từ 'quick' (nhanh) + danh từ chính 'snack' (đồ ăn vặt).", words: [ {w:"a", pos:"det", ipa:"ə"}, {w:"quick", pos:"adj", ipa:"kwɪk"}, {w:"snack", pos:"n", ipa:"snæk"} ] }
  ]},
  496: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'drink' (uống).", words: [ {w:"drink", pos:"v", ipa:"drɪŋk"} ] },
    { role: "O", note: "Tân ngữ (object) - danh từ không đếm được 'coffee' (không mạo từ).", words: [ {w:"coffee", pos:"n", ipa:"ˈkɒfi"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + danh từ 'work' (trước giờ làm).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔːr"}, {w:"work", pos:"n", ipa:"wɜːrk"} ] }
  ]},
  497: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'read' (đọc).", words: [ {w:"read", pos:"v", ipa:"riːd"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'the' + danh từ chính 'news' (tin tức, có -s nhưng không đếm được, chia số ít).", words: [ {w:"the", pos:"det", ipa:"ðə"}, {w:"news", pos:"n", ipa:"njuːz"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - trạng từ chỉ nơi chốn/cách thức 'online' (trên mạng).", words: [ {w:"online", pos:"adv", ipa:"ˈɒnlaɪn"} ] }
  ]},
  498: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'They'.", words: [ {w:"They", pos:"pron", ipa:"ðeɪ"} ] },
    { role: "V", note: "Động từ (verb) - 'check' (xem, kiểm tra).", words: [ {w:"check", pos:"v", ipa:"tʃɛk"} ] },
    { role: "O", note: "Tân ngữ (object) - cụm danh từ, 'her' (của cô ấy) + tính từ 'social' + danh từ chính 'media' (social media = mạng xã hội).", words: [ {w:"her", pos:"det", ipa:"hər"}, {w:"social", pos:"adj", ipa:"ˈsoʊʃəl"}, {w:"media", pos:"n", ipa:"ˈmiːdiə"} ] }
  ]},
  499: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'You'.", words: [ {w:"You", pos:"pron", ipa:"juː"} ] },
    { role: "V", note: "Động từ (verb) - 'arrive' (đến), nội động từ.", words: [ {w:"arrive", pos:"v", ipa:"əˈraɪv"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'before' + 'the' + danh từ 'staff' (nhân viên, danh từ tập hợp).", words: [ {w:"before", pos:"prep", ipa:"bɪˈfɔːr"}, {w:"the", pos:"det", ipa:"ðə"}, {w:"staff", pos:"n", ipa:"stæf"} ] }
  ]},
  500: { parts: [
    { role: "S", note: "Chủ ngữ (subject) - đại từ nhân xưng 'We'.", words: [ {w:"We", pos:"pron", ipa:"wiː"} ] },
    { role: "V", note: "Động từ (verb) - 'leave' (về, rời đi), nội động từ.", words: [ {w:"leave", pos:"v", ipa:"liːv"} ] },
    { role: "A", note: "Trạng ngữ (adverbial) - cụm giới từ chỉ thời gian, 'right' (nhấn mạnh: ngay) + 'on' + danh từ 'time' (on time = đúng giờ).", words: [ {w:"right", pos:"adv", ipa:"raɪt"}, {w:"on", pos:"prep", ipa:"ɒn"}, {w:"time", pos:"n", ipa:"taɪm"} ] }
  ]}
};
