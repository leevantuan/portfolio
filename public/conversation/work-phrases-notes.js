/* ===== Talk · Mẫu câu đi làm · phần "Vì sao dùng vậy" cho cả 4 cấp độ =====
 * workWhy(câu tiếng Anh, level) trả về tối đa 3 ghi chú ngắn [{k: cụm trong câu, t: giải thích}], gồm các nguồn:
 *   PHRASES: cụm cố định   VERBS: sắc thái động từ chính   PATTERNS, BASICS: cấu trúc, giới từ, mạo từ   tense(): thì và kiểu câu
 * Câu nào cũng được so với các bảng này, nên thêm câu mới vào data thường không phải viết thêm ghi chú.
 * PHRASES, PATTERNS, BASICS: mỗi dòng "regex => giải thích", dòng trên được ưu tiên. VERBS: "động từ[/quá khứ[/V3]] => giải thích".
 */
(function(){
'use strict';

const PHRASES=`
Nice working with you => Rút gọn của “It was nice working with you”, câu chào khi chia tay. Sau “nice” dùng V-ing để nói về việc đã trải qua.
Time to go home => Rút gọn của “It's time to go home”. Sau “time” dùng “to” + động từ.
Thank you for => Cảm ơn về điều gì thì dùng “for”: thank you for + danh từ hoặc V-ing.
says thank you => “Say” + lời nói ra. Không dùng “tell thank you”.
thanked us for => Thank + người + for + lý do.
thanked me for => Thank + người + for + lý do.
thanked everyone for => Thank + người + for + lý do.
calls to ask about => “To ask” nói mục đích của cuộc gọi. Hỏi về điều gì thì dùng “about”.
asked for a day off|request a day off => “A day off” là một ngày nghỉ. “Off” mang nghĩa không làm việc.
approve my time off => “Time off” là thời gian được nghỉ, không đếm được nên không có “a”.
take sick leave => “Leave” ở đây là danh từ: kỳ nghỉ phép. “Sick leave” là nghỉ ốm, đi với “take”.
calls? in sick|called in sick => Cụm cố định: gọi đến công ty báo nghỉ ốm.
take a short break|take a break => “Nghỉ giải lao” đi với “take”, không nói “do a break”.
takes a nap => “Chợp mắt” đi với “take”. Cũng có thể dùng động từ “nap”.
need a break|deserves a break => “Break” là danh từ đếm được, nên có “a”.
coffee break|lunch break => Danh từ đứng trước làm rõ loại: giờ nghỉ uống cà phê, giờ nghỉ trưa.
turns? on|turned on => “Turn on” là bật thiết bị. Ngược lại là “turn off”.
turn off|switch off => “Off” mang nghĩa tắt. Ngược lại là “on”.
turn up => “Turn up” là vặn to, tăng lên. Ngược lại là “turn down”.
wake up => “Wake up” là thức dậy, mở mắt. “Get up” là ra khỏi giường.
hang up the phone => “Hang up” là cúp máy.
hang up my coat => “Hang up” ở đây là treo lên. Cùng cụm này với điện thoại thì nghĩa là cúp máy.
hand in => “Hand in” là nộp cho người có trách nhiệm. Trang trọng hơn thì dùng “submit”.
fill out => “Fill out” là điền đầy đủ một mẫu đơn. Cũng nói “fill in”.
filled every form => Điền đơn thường nói “filled out”. Chỉ dùng “filled” thì người nghe vẫn hiểu.
puts the files away => “Put away” là cất về đúng chỗ. Đồ vật có thể đứng giữa hai từ.
put down => “Put down” là đặt xuống.
throw away => “Throw away” là vứt đi.
note down => “Note down” là ghi lại để khỏi quên.
adds up => “Add up” là cộng dồn lại để ra tổng.
stand up => “Stand up” là đứng dậy. Ngược lại là “sit down”.
clock in|clock out|punch the time card|badge in => Chấm công: “in” khi vào ca, “out” khi ra ca.
sign in|sign out => “Sign in” là đăng nhập, ghi tên khi vào. “Sign out” là khi ra.
back up => “Back up” là sao lưu. Viết liền “backup” thì thành danh từ.
call in a favor => Thành ngữ: nhờ lại người mà trước đây mình từng giúp.
do a small favor => “Giúp một việc” đi với “do”: do a favor, do someone a favor.
gets along with => “Get along with” là hòa hợp với ai. Phải có “with” trước người.
gets? promoted|get promoted => “Get” + V3 là bị động: được người khác thăng chức.
gets? paid|get paid => “Get paid” là được trả lương. Dùng V3 “paid” vì mình là người nhận.
get a big promotion|got a promotion => “Promotion” là danh từ đếm được. Nói cách khác: get promoted.
got good feedback|gave me useful feedback|give useful feedback => “Feedback” không đếm được: không có “a” và không thêm -s.
received \\w+ (interview )?feedback|receiving \\w+ (management )?feedback|receiving feedback|requested feedback|feedback => “Feedback” không đếm được: không có “a” và không thêm -s.
get a (small )?raise|gets a (small )?raise|asks for a raise|hope for a raise => “A raise” là danh từ: một lần tăng lương (Anh-Mỹ). Anh-Anh nói “a pay rise”.
get the job => Dùng “the” vì là đúng công việc đã ứng tuyển. “Get the job” là trúng tuyển.
gets a job offer|another job offer|accepts the new offer|accepted our offer => “Offer” là lời mời, đề nghị. “Job offer” là lời mời nhận việc.
gets a call => “Get a call” là có người gọi đến. Mình gọi đi thì nói “make a call”.
make a (sales )?call => “Make a call” là gọi điện đi.
get no response yet => “Yet” thường đi với câu phủ định thì hoàn thành: They haven't got a response yet.
make a (big )?mistake|made a mistake => “Mắc lỗi” đi với “make”, không nói “do a mistake”.
by mistake|my mistake|own mistakes|for the mistake|for any mistakes|for mistakes|without mistakes => “Mistake” là lỗi do làm sai. Đếm được nên nhiều lỗi thì thêm -s.
a mistake in the|an error in the => Lỗi nằm trong tài liệu thì dùng “in”.
makes? a list|make a meeting agenda => “Make” dùng khi tạo ra một thứ mới.
makes coffee|making coffee|make tea => Pha đồ uống đi với “make”.
does good work => “Do” đi với “work”. “Work” không đếm được nên không có “a”.
making (your |the |a )?(final )?(decisions?|selection|recommendation) => “Decision”, “selection”, “recommendation” đi với “make”, không dùng “do”.
decision made|every decision made => “Made” là V3 rút gọn của “that was made”: quyết định đã được đưa ra.
meets? (a |the )?(tight )?deadline|met the deadline|meet the (project )?deadline|meeting every important deadline => “Meet a deadline” là làm xong kịp hạn. Ở đây “meet” nghĩa là đáp ứng, không phải gặp.
tight deadlines?|tight schedule => “Tight” (chật) nói về hạn hoặc lịch rất gấp, không còn khoảng trống.
managed the deadline => “Manage” ở đây là xoay xở được với hạn. Phổ biến hơn là “meet the deadline”.
ahead of (the )?(\\w+ )?(schedule|deadline) => “Ahead of” là sớm hơn mốc đã định. Ngược lại là “behind schedule”.
on schedule => “On schedule” là đúng tiến độ, không sớm và không trễ.
on time => “On time” là đúng giờ đã hẹn. “In time” là kịp lúc.
at the same time => “At” đi với một thời điểm. Cụm này nghĩa là cùng lúc.
right now => “Right now” mạnh hơn “now”: ngay lúc này.
just now => “Just now” là vừa mới xong, đi với quá khứ đơn.
before everyone (else )?(arrives|arrived)?$ => “Before everyone” là trước tất cả những người khác.
am not tired => Phủ định của “be” chỉ cần thêm “not”, không dùng “don't”.
is not here|is not in the office => Phủ định của “be” chỉ cần thêm “not”, không dùng “don't”.
am ready for|ready for => “Ready for” + danh từ. Nếu là động từ thì “ready to” + động từ.
is at work|at work$|at work => “At work” là ở chỗ làm. Cụm này không có “the”.
come to work|go to work|walks? (fast )?to work|drive to work|bike to work|bus to work => “Work” chỉ nơi làm nói chung nên không có “the”: to work.
brings cake to work => “To work” là đến chỗ làm, không có “the”.
arrives at work|arrived at work => “Arrive” đi với “at” khi đến một địa điểm. Không nói “arrive to”.
arrived at the office => “Arrive” đi với “at” khi đến một địa điểm. Không nói “arrive to”.
goe?s? home|go home|drive home|arrive home|taxi home|leave home => “Home” đi thẳng sau động từ, không có “to”.
from home|at home => “Home” không cần “the” hay “my” trong cụm này.
leaves? work|leaving work|leave work early => “Leave work” là tan làm. “Leave” đi thẳng với nơi rời đi, không có “from”.
leaving the office|leave the office => “Leave” đi thẳng với nơi rời đi, không có “from”.
starts? work|finish work|finishes work|start work => “Work” ở đây là danh từ chỉ giờ làm, không đếm được nên không có “a” hay “the”.
looking for|look for => “Look for” là tìm kiếm. “Look at” là nhìn vào.
search for|searches for => “Search for” + thứ cần tìm. Thiếu “for” thì nghĩa là lục soát nơi đó.
waits? for|waiting for => “Wait” luôn cần “for” trước người hoặc vật mình đợi.
wait in the|wait outside => “Wait” + nơi chốn thì không cần “for”.
waits in heavy traffic => Kẹt xe đông dùng “heavy”, không dùng “crowded”. Ở trong dòng xe nên dùng “in”.
listens? to|listen to => “Listen” luôn cần “to” trước người hoặc vật mình nghe.
talks? to|talked to|talking to|talks to us|speaks to => Nói chuyện với ai: “talk to” hoặc “speak to”.
talking with => “Talk with” giống “talk to”, hơi nghiêng về trò chuyện hai chiều.
talking on the phone => Qua điện thoại thì dùng “on the phone”.
appl(y|ied|ying) for => “Apply for” + vị trí mình muốn. Nộp vào công ty thì dùng “apply to”.
asks? for|asked for => “Ask for” là xin, yêu cầu một thứ. “Ask” + người là hỏi người đó.
asks? a question|asked her boss a question|asked another question|asked several practical questions|asked simple questions|ask questions => “Ask” đi thẳng với “question”. Không dùng “say” hay “make a question”.
asked everyone to|encouraged (everyone|us) to => Động từ + người + “to” + động từ: bảo, khuyến khích ai làm gì.
invited (our team|everyone|the customer) to => “Invite” + người + to + sự kiện hoặc nơi đến.
left happy => “Leave” + tính từ: ra về trong tâm trạng đó.
come in late => “Come in” ở đây là đến chỗ làm. “Come in late” là đi làm trễ.
went (very )?smoothly => “Go smoothly” là diễn ra suôn sẻ. “Go” ở đây không phải đi.
working on => “Work on” + việc: đang dành công sức làm việc đó.
late for => “Late for” + việc: trễ giờ làm gì.
concerns raised => “Raised” là V3 rút gọn của “that were raised”: các lo ngại được nêu ra.
before affecting => Chuẩn hơn là “before it affected project progress”, vì thứ gây ảnh hưởng là vấn đề, không phải “he”.
very (smart|kind) => “Very” đứng trước tính từ để nhấn mạnh.
asked another|answered my|answers? my question => “Answer” đi thẳng với “question”, không có “to”.
answers? the phone|answered the phone|answering phone calls|answered every phone call|answer this call|answer a work call => “Answer the phone” là nghe máy, bắt máy. Không dùng “listen to the phone”.
answer an email|answered (every|several) emails?|answering customer emails => “Answer an email” không cần “to”. Nếu dùng “reply” thì phải có “to”.
repl(y|ied|ying) to|responded (\\w+ )?to|responded to|responding to => “Reply” và “respond” cần “to” trước thứ mình trả lời.
reply before => “Reply” ở đây không có “to” vì không nêu trả lời ai.
good at|very good at => Giỏi việc gì thì dùng “good at” + danh từ hoặc V-ing. Không dùng “good in”.
responsible for => “Responsible for” + việc mình phụ trách. Luôn đi với “for”.
stressed about|worry about => Lo lắng về điều gì thì dùng “about”.
stressed at work|feel stressed => “Stressed” (-ed) nói cảm giác của người. “Stressful” nói về công việc gây căng thẳng.
proud of => Tự hào về điều gì thì dùng “of”.
dream of => “Dream of” là mơ ước, thường nói về mong muốn. “Dream about” hay dùng cho giấc mơ khi ngủ.
(feels?|felt) (very |much )?(more )?\\w+ => Sau “feel” là tính từ, không phải trạng từ: feel happy, không phải feel happily.
looks? (very |much |more )?(tired|clean|better|busy|ready|organized)|looked (very |much |more |unusually )?(satisfied|pleased|different|brighter|cleaner|busier|organized|welcoming) => “Look” ở đây nghĩa là trông có vẻ, nên theo sau là tính từ.
seem(ed)? (\\w+ )?(happy|satisfied|busy) => “Seem” + tính từ: có vẻ như, theo cảm nhận của người nói.
stayed on => “Stay on” là vẫn sáng, không tắt.
stayed (open )?(at|longer) => “Stay” là giữ nguyên chỗ hoặc trạng thái. “Stay open” là vẫn mở cửa.
am a student|is a teacher|is a nurse => Nghề nghiệp của một người phải có “a” hoặc “an”: a teacher.
is my boss|is my coworker|is the new team leader => Giới thiệu một người là ai thì dùng “be” + danh từ.
two more workers|one more copy|one more time => Số + “more”: thêm bấy nhiêu nữa.
more time|more tasks|more training|more space|more ink|more details|more information|more meeting chairs|more writing paper|more printer paper|more desk space|more office supplies|more customer => “More” + danh từ: thêm, nhiều hơn. Danh từ đếm được thì ở số nhiều.
another(?= \\w) => “Another” + danh từ số ít: thêm một cái nữa hoặc một cái khác.
too much => “Too much” + danh từ không đếm được: quá nhiều. Đếm được thì dùng “too many”.
a lot of => “A lot of” dùng được với cả danh từ đếm được và không đếm được.
enough \\w+ => “Enough” đứng trước danh từ: enough time. Với tính từ thì đứng sau: good enough.
at all => “At all” nhấn mạnh câu phủ định: hoàn toàn không.
five days a week => “A” ở đây nghĩa là mỗi: năm ngày mỗi tuần.
part time|full time => Đi sau động từ để nói kiểu làm việc. Làm tính từ thì có gạch nối: a full-time job.
two jobs => “Job” đếm được nên thêm -s. “Work” thì không đếm được.
works? overtime|worked overtime|working overtime => “Overtime” là trạng từ, đi thẳng sau “work”. Không nói “do overtime work”.
the night shift|the morning shift|the early shift|the late shift|a night shift|my shift|after a shift|shifts with => “Shift” là ca làm. Ca cố định ai cũng biết thì dùng “the”: the night shift.
by bus => Nói phương tiện thì dùng “by” và không có mạo từ: by bus.
take the (same )?bus|take the bus => Đi xe buýt dùng “take”. Đi bộ thì dùng “walk”.
take the elevator up => Đi thang máy dùng “take”. “Up” chỉ hướng đi lên.
run to catch it => “To catch” nói mục đích: chạy để kịp xe. “Catch a bus” là bắt kịp xe.
stand up to stretch|stop to => Dùng “to” + động từ vì nói mục đích: làm vậy để làm gì. Không dùng “for” + động từ.
miss the morning bus|miss a work day|misses the sales goal|miss the team meeting|missed the morning meeting => “Miss” là lỡ mất hoặc không đạt được, không phải nhớ nhung.
missing (document|folder|badge) => “Missing” là tính từ: bị thất lạc, không thấy đâu.
reach(es|ed)? (the|my|every) (\\w+ )?(goal|project milestone|milestone)|beats her sales goal|achieved (his targets|all) => Đạt mục tiêu: “reach”, “achieve” hoặc “hit”. “Beat” là vượt mục tiêu.
close a big deal => “Close a deal” là chốt được hợp đồng. “Close” ở đây không phải đóng cửa.
pitch a new idea => “Pitch” là trình bày ngắn để thuyết phục người khác đồng ý.
wear(s)? a suit|wear(s)? (my|a|safety) (\\w+ )*(uniform|tag|hat|gloves)|wear new => “Wear” là đang mặc, đeo trên người. Hành động mặc vào là “put on”.
changes into => “Change into” là thay sang bộ đồ khác.
carry a work badge => “Carry” là mang theo bên mình. “Wear” là đeo trên người.
sits? (at|near|next to) => “Sit at” là ngồi vào bàn, “near” là gần, “next to” là ngay bên cạnh.
moves? my chair closer => “Closer” là so sánh hơn của “close”: gần hơn.
walk around => “Around” là đi vòng quanh, không có đích cụ thể.
smiles? at|nod at|wave(s)? at => Hướng về phía ai thì dùng “at”: smile at, nod at, wave at.
shakes hands with => “Hands” luôn ở số nhiều vì cần hai bàn tay. Bắt tay với ai thì dùng “with”.
laugh with => “Laugh with” là cùng cười. “Laugh at” là cười chê, nên đừng nhầm.
raise my hand => “Raise” luôn cần tân ngữ: giơ cái gì lên. “Rise” là tự lên.
works? hard|works very hard => “Hard” ở đây là trạng từ: chăm chỉ. “Hardly” lại nghĩa là hầu như không.
hard work => “Hard work” là danh từ không đếm được: sự chăm chỉ. “Work hard” mới là động từ.
(type|learns|speaks|walk) (very )?fast => “Fast” vừa là tính từ vừa là trạng từ. Không có từ “fastly”.
works? (very )?well|works well under => “Well” là trạng từ của “good”, dùng để tả động từ.
under (significant |pressure)(time )?(pressure)?|under pressure => Chịu áp lực thì dùng “under”: under pressure.
works? better|work better => “Better” ở đây là so sánh hơn của “well”: làm việc tốt hơn.
try my best => “Try my best” là cố hết sức. Cũng nói “do my best”.
the best in => So sánh nhất có “the”. Trong một nhóm thì dùng “in”: the best in our team.
works? (in an office|in a factory|at a bank|in a (big )?company)|cook in a restaurant|teach at a school => “In” nhấn bên trong tòa nhà, “at” nhấn nơi làm việc. Nhiều nơi dùng được cả hai.
works? together|reviewing \\w+ together => “Together” đứng cuối câu: cùng nhau.
runs a small shop|run a => “Run” ở đây là điều hành, không phải chạy.
own a small business => “Own” là làm chủ, sở hữu. “Run” là điều hành.
manage a busy restaurant => “Busy restaurant” là quán đông khách.
open a new branch|transfer to another branch => “Branch” là chi nhánh.
start(s)? (my|your) own business => “Own” đặt sau “my/your” để nhấn mạnh là của riêng mình.
business trip|work trip => “Trip” là chuyến đi ngắn ngày. Đang đi công tác thì dùng “on a business trip”.
on vacation|from (his|her) vacation|my vacation|vacation days => “Vacation” là kỳ nghỉ (Anh-Mỹ). Anh-Anh nói “holiday”.
job interview => “Job interview” là phỏng vấn xin việc. “Job” đứng trước làm rõ loại phỏng vấn.
cover letter => “Cover letter” là thư xin việc gửi kèm CV.
social media => “Media” không cần “the” trong cụm này.
the news => “News” có -s nhưng là số ít, không đếm được: the news is good.
drinks? some water|some water => “Some” + danh từ không đếm được: một ít.
drinks? (water|tea|coffee) => Đồ uống nói chung không đếm được nên không có “a”.
eats? lunch|eat lunch|having lunch|lunch here|for lunch|after lunch|before lunch => Tên bữa ăn không có mạo từ: lunch, không phải the lunch.
share(d)? their lunch|buys lunch => Tên bữa ăn không cần “a” hay “the”.
lends his coworker money => “Lend” là cho mượn. “Borrow” là đi mượn.
borrow(ed)? => “Borrow” là đi mượn về. “Lend” là cho người khác mượn.
for ourselves => “Ourselves” là cho chính chúng tôi.
ask(s)? (for )?help|offer help => “Help” ở đây là danh từ không đếm được.
helped me with|help (my|a|an) => “Help” + người. Nếu nói giúp việc gì thì thêm “with”.
help me prepare|help(ed)? (solve|improve|everyone understand) => Sau “help” dùng động từ nguyên mẫu, có “to” hay không đều đúng.
volunteered to help => “Volunteer to” + động từ: tự nguyện làm gì.
congratulate(d)? (her|me) on => “Congratulate” + người + on + chuyện vui. Không dùng “for” như tiếng Việt.
agree with|disagree with => “Agree with” + người hoặc ý kiến. Không có “be” phía trước.
agreed process => “Agreed” ở đây là tính từ: đã được thống nhất.
resigns? from|resigned from => “Resign from” + công việc. Trang trọng hơn “quit”.
retire next year soon => Chỉ cần một mốc thời gian: “I retire next year” hoặc “I'm retiring soon”.
spend my whole paycheck => “Spend” là tiêu tiền. “Paycheck” là tiền lương nhận mỗi kỳ.
save part of => “Part of it” là một phần của số đó.
prefer working|prefer the|prefers morning|preferred an => “Prefer” là thích hơn. Theo sau là danh từ hoặc V-ing.
enjoy (working|helping|my)|i enjoy => Sau “enjoy” là danh từ hoặc V-ing, không dùng “to” + động từ.
stopped working|stop working => “Stop” + V-ing là ngừng việc đang làm. “Stop to” + động từ là dừng lại để làm việc khác.
quit smoking => “Quit” + V-ing: bỏ hẳn một việc.
started working => “Start” đi được với cả V-ing và “to” + động từ.
finish(ed)? (organizing|reviewing|preparing)|celebrated finishing => Sau “finish” dùng V-ing, không dùng “to” + động từ.
suggested? (improving|changing|simplifying) => “Suggest” + V-ing. Không nói “suggest to do”.
recommended (improving|updating|adjusting) => “Recommend” + V-ing. Không nói “recommend to do”.
keep (your|the|this|all) => “Keep” + vật + tính từ: giữ cho nó luôn như vậy.
needs cleaning => “Need” + V-ing mang nghĩa bị động: cần được lau chùi.
needs? to|need to => “Need to” + động từ: cần làm. Nhẹ hơn “must”.
wants to => “Want to” + động từ. Không nói “want do”.
learning to use => “Learn to” + động từ: học để biết cách làm.
going to quit => “Be going to” nói dự định đã có sẵn trong đầu.
remember to => “Remember to” + động từ: nhớ để làm. “Remember” + V-ing là nhớ đã làm rồi.
remembered to => “Remember to” + động từ: nhớ để làm. “Remember” + V-ing là nhớ đã làm rồi.
forgot to => “Forget to” + động từ: quên, chưa làm. “Forget” + V-ing là quên chuyện đã làm.
instead of => “Instead of” + danh từ hoặc V-ing: thay vì.
deal(ing)? with => “Deal with” là xử lý một việc khó hoặc người khó.
set(ting)? up => “Set up” là lắp đặt, chuẩn bị cho sẵn sàng dùng.
set a new goal|set an alarm => “Goal” và “alarm” đều đi với “set”.
take(s)? notes => “Ghi chép” đi với “take”: take notes.
taking a training course|attending an online course|attend a training class => Học một khóa: “take” hoặc “attend a course”. “Course” đếm được nên có “a”.
gave a great presentation|give a short speech => “Presentation” và “speech” đi với “give”, không dùng “do” hay “say”.
gives? (me )?a task|give a work update => “Give” + người + vật. Đưa người lên trước thì không cần “to”.
gave (\\w+ )*instructions|give clear instructions|follow(ed)? (the |clear |every )?instructions? => “Instructions” (chỉ dẫn) thường ở số nhiều và đi với “give”, “follow”.
follow(s)? (the work rules|my boss's orders)|obey the safety rules => “Follow” là làm theo. “Obey” mạnh hơn: phải tuân theo.
break a work rule => “Break a rule” là phạm quy. Ngược lại là “follow”.
has a job|has good skills|have a meeting|have a new task|have a tight|have a busy|has a lot|has two|has free|have a job => “Have” nói mình có điều gì. He/She thì đổi thành “has”.
book(ed)? (a|the|some) => “Book” ở đây là động từ: đặt trước. “Reserve” trang trọng hơn.
call(s)? a quick meeting => “Call a meeting” là triệu tập một cuộc họp, không phải gọi điện.
called the customer back => “Call back” là gọi lại. Người được gọi đứng giữa hai từ.
call me after work => “After work” là sau giờ làm, không có “the”.
calls about a => “Call about” + vấn đề: gọi vì chuyện gì.
leave a voice message|leave the work (chat|group) => “Leave” có hai nghĩa: để lại (lời nhắn) và rời khỏi (nhóm).
join(s|ed)? (the|our|a) => “Join” đi thẳng với nhóm hoặc cuộc họp, không có “with” hay “into”.
joining (our|a) => “Join” đi thẳng với nhóm hoặc cuộc họp, không có “with” hay “into”.
attend(ed|ing|s)? => Không nói “attend to a meeting”, vì “attend” đã có nghĩa “đi dự”. Trang trọng hơn “go to”.
participated (\\w+ )?in => “Participate” luôn cần “in”. Cùng nghĩa với “take part in”.
contributed to => “Contribute to” là đóng góp vào việc gì.
discuss(ed|ing)? (the|this|future|possible|tomorrow's|customer|our|several|ways|next|your|project|your|today's) (\\w+ )?(\\w+ )?with => “Discuss” đi thẳng với chủ đề, không có “about”. Với ai thì thêm “with”.
discuss(ed|ing)? => Không nói “discuss about”, vì “discuss” đã có nghĩa “bàn về”.
explain(ed|s)? => “Explain” + điều cần giải thích. Muốn nêu người nghe thì “explain it to me”, không nói “explain me”.
welcom(e|es|ed|ing) (a|the|our|every|new|another|me|several|interns) => “Welcome” ở đây là động từ, đi thẳng với người. Không cần “to” ở giữa.
shows? me the numbers => “Show” + người + vật: cho ai xem cái gì.
send you|send me => “Send” + người + vật. Đảo lại thì cần “to”: send it to me.
sending (it|the) => “Send” là gửi. Gửi cho ai thì thêm “to”.
remind(ed)? (me|everyone) about => “Remind” + người + about + việc. Đi với động từ thì “remind me to”.
followed up with => “Follow up with” + người: liên hệ tiếp để theo dõi.
followed company policies|followed company procedures => “Policy” là quy định, “procedure” là các bước phải làm.
customer follow-up => “Follow-up” có gạch nối là danh từ: lần liên hệ tiếp theo.
double-check => “Double-check” là kiểm tra lại lần nữa cho chắc.
lasted => “Last” ở đây là động từ: kéo dài bao lâu. Theo sau là khoảng thời gian, không cần “for”.
exactly => “Exactly” nhấn mạnh đúng chính xác.
ended with => “End with” là kết thúc bằng điều gì.
focused on => “Focus on” + điều được chú trọng. Luôn đi với “on”.
focus on => “Focus on” là tập trung vào. Luôn đi với “on”.
resulted in => “Result in” là dẫn đến kết quả. “Result from” là do nguyên nhân nào.
commitment to => “Commitment to” + danh từ hoặc V-ing: sự cam kết với điều gì.
efforts despite|despite => “Despite” + danh từ: mặc dù. Không có “of”, và không đi thẳng với một mệnh đề.
for leading => “For” + V-ing nói lý do được ghi nhận.
meeting minutes => “Minutes” ở đây là biên bản họp, luôn ở số nhiều. Không liên quan đến phút.
action items => “Action items” là danh sách việc phải làm sau buổi họp.
action plans? => “Action plan” là kế hoạch ghi rõ ai làm gì, khi nào.
kickoff meeting => “Kickoff meeting” là buổi họp khởi động dự án.
purchase order => “Purchase order” (PO) là đơn đặt hàng chính thức của công ty.
placing the order => “Đặt hàng” đi với “place”: place an order.
contingency plans => “Contingency plan” là kế hoạch dự phòng khi có sự cố.
board meeting => “Board” ở đây là hội đồng quản trị.
risk assessment => “Assessment” là danh từ của “assess”: bản đánh giá.
resource allocation => “Allocation” là danh từ của “allocate”: sự phân bổ.
brainstorming sessions? => “Brainstorming” là cùng nhau nghĩ ra nhiều ý tưởng.
performance reviews? => “Performance review” là buổi đánh giá kết quả làm việc.
annual (management |business )?review => “Annual” là hằng năm, trang trọng hơn “yearly”.
competing priorities => “Competing” là tranh nhau: nhiều việc ưu tiên cùng lúc.
project milestones?|every milestone => “Milestone” là cột mốc quan trọng của dự án.
key (clients|updates|decisions|achievements) => “Key” ở đây là tính từ: quan trọng, chủ chốt.
stakeholders? => “Stakeholder” là mọi người có liên quan đến dự án, rộng hơn “client”.
cross-functional teams => “Cross-functional” là gồm người của nhiều bộ phận khác nhau.
long-term => “Long-term” có gạch nối vì là tính từ đứng trước danh từ.
(project )?lifecycle => “Lifecycle” là toàn bộ vòng đời, từ lúc bắt đầu đến khi kết thúc.
project handover => “Handover” là việc bàn giao. Động từ là “hand over”.
rollout => “Rollout” là đợt triển khai cho người dùng. Động từ là “roll out”.
customer retention => “Retention” là giữ chân: làm khách cũ tiếp tục ở lại.
onboarding => “Onboarding” là giai đoạn giúp nhân viên mới làm quen việc.
human resources => “Human Resources” (HR) là phòng nhân sự. Là tên phòng nên viết hoa.
better (payment )?terms => “Terms” số nhiều là điều khoản. Số ít “term” là thuật ngữ hoặc kỳ hạn.
staff shortages => “Shortage” là tình trạng thiếu. “Staff shortage” là thiếu người.
conducted research => “Research” đi với “do” hoặc “conduct”, không đếm được nên không thêm -s.
for approval|without hesitation|without objections|without concerns => Giới từ + danh từ chung, không cần mạo từ.
delivered outstanding results|delivered consistent results|achieved excellent results => “Results” đi với “deliver”, “achieve” hoặc “get”.
satisf(ied|action) => “Satisfied” là tính từ: hài lòng. “Satisfaction” là danh từ.
customer complaints?|the complaint|a complaint|to complaints => “Complaint” là danh từ. Động từ là “complain”, không có “t”.
some useful advice|helpful advice|valuable advice => “Advice” không đếm được: không có “an” và không thêm -s. Động từ là “advise”.
information => “Information” không đếm được: không có “an” và không thêm -s.
equipment => “Equipment” không đếm được, không thêm -s.
(interview|training|presentation|welcome|building|briefing) materials => “Materials” ở đây là tài liệu.
additional (training|support|resources|information|responsibilities|copies|customer) => “Additional” trang trọng hơn “more” và “extra”.
office supplies => “Supplies” số nhiều là đồ dùng văn phòng.
new hire => “Hire” ở đây là danh từ: người mới tuyển.
printer paper|fresh paper|used paper => “Paper” là giấy nói chung thì không đếm được. “Một tờ giấy” là “a piece of paper”.
prints a paper|signs the paper => “Paper” ở đây là giấy tờ. Nói rõ hơn thì dùng “document”.
the whole (file|team|contract)|the entire (team|department|project) => “Whole/entire” đứng giữa “the” và danh từ: toàn bộ.
my whole team|the entire => “Whole/entire” + danh từ số ít: toàn bộ.
the office more|quite late|quite quickly => “Quite” là khá, nhẹ hơn “very”.
`;

const PATTERNS=`
before (?!tomorrow|everything|morning|lunchtime|training)\\w+ing\\b => Dùng V-ing vì “before” ở đây là giới từ, và hai việc do cùng một bên làm.
before(?= (?!tomorrow|everything|morning|lunchtime|training)\\w+ing\\b) => Dùng V-ing vì “before” ở đây là giới từ, và hai việc do cùng một bên làm.
after (?!tomorrow|everything|morning|lunchtime|training)\\w+ing\\b => Dùng V-ing vì “after” ở đây là giới từ, và hai việc do cùng một bên làm.
after(?= (?!tomorrow|everything|morning|lunchtime|training)\\w+ing\\b) => Dùng V-ing vì “after” ở đây là giới từ, và hai việc do cùng một bên làm.
without (?!any)\\w+ing\\b => “Without” là giới từ nên động từ theo sau phải thêm -ing.
while \\w+ing => “While” + V-ing: làm hai việc cùng lúc, cùng một người làm.
by \\w+ing\\b => “By” + V-ing nói cách làm: bằng cách.
for (handling|improving)\\b => “For” + V-ing nói công dụng: để làm việc gì.
using (the|updated) => “Using” ở đây nghĩa là bằng cách dùng.
before the office opened|before the visitors (arrive|arrived)|before they escalated|before the deadline arrived|before the implementation started|before the training begins|before the presentation begins|before implementation (begins|officially started)|before production started|after everyone left => “Before/after” cũng nối được với cả một câu có chủ ngữ và động từ.
if the schedule changes => Sau “if” dùng hiện tại đơn, dù nói về tương lai.
whether => “Whether” là liệu có hay không. Sau nó là trật tự câu kể, không đảo như câu hỏi.
than (we )?expected => “Than expected” là so với dự kiến. Rút gọn của “than it was expected”.
earlier$ => “Earlier” ở cuối câu là lúc nãy, trước đó.
later$ => “Later” ở cuối câu là lát nữa, để sau.
(earlier|later|longer|busier|faster|quieter|stronger|brighter|larger|easier|cleaner|better|friendlier|closer)\\b => So sánh hơn: từ ngắn thêm -er, riêng “good/well” thành “better”.
more (efficient|efficiently|comfortable|organized|welcoming|reliable|clearly|specifically) => Tính từ, trạng từ dài thì so sánh bằng “more”, không thêm -er.
to(?= (improve|achieve|enhance|build|reduce|increase|address|identify|meet|complete|support|avoid|solve|confirm)(?!\\w)) => Dùng “to” + động từ vì nói mục đích: làm vậy để làm gì. Không dùng “for” + động từ.
ways to|way to|opportunities to|time to|ability to => Danh từ này + “to” + động từ: cách, cơ hội, khả năng để làm gì.
based on => “Based on” là dựa trên. Luôn đi với “on”.
regarding => “Regarding” là về việc, trang trọng hơn “about”.
according to => “According to” là theo như, đúng theo.
across => Dùng “across” vì việc trải khắp nhiều nơi, nhiều nhóm. “In” chỉ nói một nơi.
throughout => Dùng “throughout” để nhấn suốt từ đầu đến cuối. “During” chỉ là vào lúc nào đó bên trong.
during => Dùng “during” vì theo sau là danh từ. Nếu theo sau là cả câu thì dùng “while”.
within => “Within” là trong vòng, không vượt quá mốc đó.
between => “Between” dùng cho hai bên hoặc các bên tách biệt rõ.
against => “Against” ở đây là so với, đối chiếu với.
without (any |additional |further |major )?\\w+ => “Without” + danh từ: mà không có.
until => “Until” là cho đến tận lúc đó. “By” là chậm nhất vào lúc đó.
for future => “For” nói mục đích dùng về sau.
by (email|topic|department|project) => “By” nói cách thức hoặc tiêu chí: bằng email, theo chủ đề.
alphabetically => Trạng từ: theo thứ tự bảng chữ cái.
in (the|this) (meeting minutes|folder|lobby|schedule) => “In” vì nằm bên trong vật hoặc nơi đó.
in (detail|greater detail) => Cụm cố định: một cách chi tiết, không có “the”.
in a professional manner => “In a … manner” là một cách… Dài hơn nhưng trang trọng hơn “professionally”.
in the morning => Buổi trong ngày dùng “in the”: in the morning. Riêng “at night”.
on weekends|on the weekend => Ngày và cuối tuần dùng “on”. Anh-Anh nói “at the weekend”.
at (nine|eight|five|six|seven)|starts at => Giờ cụ thể đi với “at”.
before (noon|five|seven|friday|lunch|lunchtime|breakfast|tomorrow|work|next monday)\\b => “Before” + mốc thời gian: trước lúc đó, không cần giới từ khác.
before => Dùng “before” + danh từ để lấy sự kiện làm mốc: việc này xong trước mốc đó.
after => Dùng “after” + danh từ để lấy sự kiện làm mốc: việc này xảy ra sau mốc đó.
last (month|week|night|year|weekend) => “Last” + thời gian thì không có “in”, “on” hay “the”.
next (month|week|year) => “Next” + thời gian thì không có “in”, “on” hay “the”.
this (morning|afternoon|week|month|quarter|year) => “This” + thời gian thì không có “in” hay “on”.
every (friday|monday|day|week|month|single week)\\b => “Every” + danh từ số ít: every day, không phải every days.
every(?= \\w) => Sau “every” luôn là danh từ số ít.
each(?= \\w) => Sau “each” là danh từ số ít: từng cái một.
several(?= \\w) => “Several” là vài, nhiều hơn hai. Danh từ theo sau ở số nhiều.
multiple(?= \\w) => “Multiple” là nhiều, trang trọng hơn “many”. Danh từ ở số nhiều.
(two|three|ten|thirty) (\\w+ )?\\w+s => Số nhiều nên danh từ thêm -s.
(tomorrow|today|yesterday|month|week|year|quarter)'s => Thời gian + 's: của ngày, tuần đó. Không cần “of”.
with (great|remarkable|outstanding) \\w+ => “With” + danh từ để tả cách làm. Thay được cho một trạng từ.
with confidence|with professionalism|with applause => “With” + danh từ để tả cách làm.
(already) => “Already” là đã xong rồi, thường sớm hơn mong đợi. Đứng giữa “has” và V3.
(usually|always|sometimes)\\b => Trạng từ tần suất đứng trước động từ thường, nhưng đứng sau “be”.
early\\b => “Early” giữ nguyên khi làm trạng từ. Đứng sau động từ: start early.
late\\b => “Late” vừa là tính từ vừa là trạng từ: trễ. “Lately” lại nghĩa là gần đây.
twice => “Twice” là hai lần. Không cần nói “two times”.
online => “Online” vừa là tính từ vừa là trạng từ, nên không cần “on” phía trước.
outside => “Outside” là trạng từ nên không cần “at” phía trước.
everyone('s)? => “Everyone” tính là số ít: everyone is, everyone has.
everything => “Everything” tính là số ít.
daily\\b => “Daily” vừa là tính từ (hằng ngày) vừa là trạng từ (mỗi ngày).
(successfully|carefully|professionally|clearly|quickly|independently|confidently|efficiently|effectively|actively|regularly|consistently|thoroughly|promptly|immediately|politely|patiently|honestly|smoothly|quietly|correctly|simultaneously|seriously|suddenly|warmly|happily|significantly|closely|directly|positively|externally|properly|successfully) => Trạng từ đuôi -ly tả cách làm, thường đứng cuối câu hoặc ngay trước động từ chính.
(recently) => “Recently” là gần đây, không nêu ngày cụ thể.
unusually => Trạng từ đứng trước tính từ để nói mức độ: yên tĩnh, bận khác thường.
finally => “Finally” là cuối cùng cũng, sau khi chờ lâu.
for(?= (the|an|a|tomorrow's|today's|new|senior|employees|everyone|project|my|absent|each|process|management)(?!\\w)) => Dùng “for” để nói làm cho ai hoặc nhằm việc gì. Hướng đến người nhận thì dùng “to”.
with(?= (the|my|our|your|a|multiple|clients|colleagues|external|key|important|senior|department|customers|every|international|creative|minimal|standardized|available|daily)(?!\\w)) => Dùng “with” vì có người cùng làm, hoặc có thứ đi kèm.
from(?= (the|another|every|several|multiple)(?!\\w)) => “From” nói nguồn hoặc nơi xuất phát.
to(?= (the|all|everyone|management|executive|senior|every|stakeholders|team|our|unexpected)(?!\\w)) => Dùng “to” vì phía sau là người hoặc nơi nhận. Làm giúp ai thì dùng “for”.
at(?= (the|industry)(?!\\w)) => “At” + sự kiện hoặc địa điểm: tại.
on(?= (project|long-term|projects)(?!\\w)) => “On” ở đây là về một chủ đề.
(some|any)(?= \\w) => “Some” dùng trong câu khẳng định, “any” dùng trong câu hỏi và phủ định.
(new|old|big|small|short|busy|important|lazy|good|angry|simple|quick|tired|sad|heavy|great|useful|helpful|valuable|clean|tight|strong|stronger|final|detailed|revised|updated|monthly|weekly|annual|positive|clear|wrong|right|broken|strange|loose|empty|quiet)(?= \\w) => Tính từ đứng trước danh từ, ngược với tiếng Việt, và không thêm -s.
(meeting|office|work|sales|team|customer|company|project|computer|client|training|interview|contact|delivery|business|desk|coffee|notice|name|video|group|truck|delivery|water|time|budget|supplier|implementation|contract|process|employee|performance|job|login|login|network|phone|workspace|visitor|staff|status) (?!is|has|was|and|before|after|today|yesterday|now|for|with|in|on|at|to|from|early|well|looks?|feels?|needs?)\\w+ => Danh từ đứng trước bổ nghĩa cho danh từ sau. Dịch ngược từ phải sang trái, và từ đứng trước thường ở số ít.
`;
// mạo từ và sở hữu: dùng để lấp chỗ trống; ở B1, B2 chỉ thêm khi câu còn quá ít ghi chú
const BASICS=`
(a|an)(?= \\w) => “A/an” dùng cho một thứ đếm được, nhắc đến lần đầu. “An” đứng trước nguyên âm.
the(?= \\w) => “The” vì cả hai bên đều biết đang nói đến cái nào.
(my|his|her|our|their|your) \\w+ => Tiếng Anh hầu như luôn nói rõ đồ vật, người là của ai: my, his, her.
`;

const VERBS=`
accept => “Accept” là đồng ý nhận. Ngược lại là “reject” hoặc “decline”.
achieve => “Achieve” là đạt được nhờ nỗ lực, trang trọng hơn “get”.
acknowledge => “Acknowledge” là ghi nhận, thừa nhận điều người khác đã làm.
adapt => “Adapt to” là thích nghi với. “Adopt” là áp dụng, đừng nhầm.
add => Dùng “add” vì đưa thêm vào thứ đã có. Tạo mới hoàn toàn thì dùng “create”.
address => “Address” ở đây là động từ: giải quyết, nói thẳng vào vấn đề. Không phải địa chỉ.
adjust => “Adjust” là chỉnh một chút cho vừa. “Change” là thay đổi nói chung.
admire => “Admire” là ngưỡng mộ. Động từ này đi thẳng với người hoặc vật.
allocate => Dùng “allocate” vì chia nguồn lực theo kế hoạch. “Give” không có ý tính toán này.
analyze => Dùng “analyze” vì chia nhỏ ra để rút kết luận. “Look at” chỉ là xem qua.
answer => Dùng “answer” đi thẳng với người hoặc câu hỏi. Nếu đổi sang “reply” thì phải có “to”.
appreciate => “Appreciate” là trân trọng, biết ơn. Trang trọng hơn “like” hay “thank”.
approve => Dùng “approve” vì người có quyền đồng ý chính thức. Đồng ý thông thường thì dùng “agree”.
archive => “Archive” là lưu trữ lâu dài, không xóa.
arrange => “Arrange” là thu xếp, sắp lịch cho việc sắp tới.
arrive => “Arrive” là đến nơi. Nêu địa điểm thì dùng “arrive at”.
ask => “Ask” + người: hỏi ai. Không cần “to” trước người.
assess => “Assess” là đánh giá mức độ, hay dùng với năng lực và rủi ro.
assign => “Assign” là giao việc chính thức cho ai.
attend => Dùng “attend” đi thẳng với sự kiện vì đã có nghĩa “đi dự”, nên không thêm “to”.
balance => “Balance” là cân bằng nhiều việc cùng lúc, không bỏ bên nào.
become/became/become => “Become” là trở nên, nhấn vào sự thay đổi so với trước.
borrow => “Borrow” là đi mượn. “Lend” là cho mượn.
bring/brought/brought => “Bring” là mang đến chỗ người nói hoặc người nghe. “Take” là mang đi.
build/built/built => “Build” dùng được cho cả quan hệ, không chỉ công trình.
buy/bought/bought => “Buy” thân mật hơn “purchase”.
call => Dùng “call” đi thẳng với người vì đã có nghĩa “gọi cho”, nên không thêm “to”.
cancel => “Cancel” là hủy hẳn. “Postpone” là dời sang lúc khác.
carry => “Carry” là mang, bê trên tay hoặc bên mình.
celebrate => “Celebrate” + sự kiện hoặc thành công. Chúc mừng người thì dùng “congratulate”.
change => “Change” là thay đổi thành cái khác. “Update” là làm mới cái đang có.
charge => “Charge” ở đây là sạc pin. Nghĩa khác là tính tiền.
chat => “Chat” là nói chuyện phiếm, nhẹ nhàng hơn “talk”.
check => Dùng “check” vì chỉ xem có đúng, có ổn không. Xem kỹ để đánh giá thì dùng “review”.
circulate => “Circulate” là chuyển một tài liệu để mọi người lần lượt xem.
clarify => Dùng “clarify” vì có chỗ còn mơ hồ cần nói rõ. Giải thích từ đầu thì dùng “explain”.
clean => “Clean” là làm sạch. “Tidy” là dọn cho gọn.
climb => “Climb” là leo. Chữ “b” cuối không đọc.
close => Dùng “close” cho cửa, file và cửa hàng. Tắt thiết bị thì phải là “turn off”.
collaborate => “Collaborate with” + người, “on” + việc. Trang trọng hơn “work with”.
collect => “Collect” là thu thập, gom lại từ nhiều nơi.
comfort => “Comfort” ở đây là động từ: an ủi.
communicate => “Communicate” + thông tin + to + người: truyền đạt. Trang trọng hơn “tell”.
commute => “Commute” là đi lại hằng ngày giữa nhà và chỗ làm.
compare => “Compare” là đặt cạnh nhau để so sánh.
complete => Dùng “complete” vì làm đủ, không thiếu phần nào. Nghe trang trọng hơn “finish”.
confirm => Dùng “confirm” để nói chắc lại điều đã hẹn. Hỏi lần đầu thì dùng “ask”.
consolidate => “Consolidate” là gộp nhiều phần rời thành một.
continue => “Continue” là tiếp tục, không dừng lại.
contribute => “Contribute” + ý kiến, công sức: đóng góp.
cook => “Cook” là nấu. “Cook” làm danh từ là người nấu ăn, “cooker” là cái bếp.
coordinate => Dùng “coordinate” vì có nhiều người, nhiều bên cần khớp nhau. Chỉ sắp xếp thì dùng “organize”.
copy => Dùng “copy” vì làm ra bản y hệt. Không cần “same” đi kèm.
count => Dùng “count” vì đếm từng cái. Tính ra bằng công thức thì dùng “calculate”.
cover => “Cover” ở đây là bàn đến, bao quát các nội dung.
decorate => Dùng “decorate” vì thêm đồ cho đẹp. Dọn cho gọn thì dùng “tidy”.
delay => “Delay” là làm chậm lại. Hủy hẳn thì dùng “cancel”.
delegate => “Delegate” + việc + to + người: giao bớt việc của mình cho người khác.
delete => Dùng “delete” vì xóa dữ liệu trên máy. Đồ vật thật thì dùng “throw away”.
deliver => Dùng “deliver” vì mang đến đúng như đã hứa: hàng hóa, bài trình bày hay kết quả.
demonstrate => “Demonstrate” là thể hiện rõ bằng hành động, trang trọng hơn “show”.
develop => “Develop” là xây dựng dần dần, mất thời gian. “Create” là tạo ra.
dial => “Dial” là bấm số. “Call” là gọi nói chung.
direct => “Direct” + người + to + nơi: chỉ đường, hướng dẫn đến đâu.
discuss => Dùng “discuss” đi thẳng với chủ đề vì từ này đã có nghĩa “bàn về”, nên không thêm “about”.
dislike => “Dislike” là không thích. Nói “don't like” thì tự nhiên hơn khi trò chuyện.
distribute => “Distribute” là phát cho nhiều người. Thân mật hơn là “hand out”.
document => Dùng “document” làm động từ vì ghi thành văn bản để tra lại. “Write” chỉ là viết.
draw/drew/drawn => “Draw” là vẽ bằng nét. “Paint” là tô, sơn.
drink/drank/drunk => “Drink” dùng cho mọi đồ uống.
drive/drove/driven => “Drive” là lái xe ô tô. Đi xe máy, xe đạp thì dùng “ride”.
earn => “Earn” là kiếm được nhờ làm việc. “Win” là thắng được.
eat/ate/eaten => “Eat” là ăn nói chung. Với bữa ăn, “have lunch” cũng rất hay dùng.
edit => “Edit” là chỉnh sửa nội dung. “Fix” là sửa cho hết lỗi.
email => “Email” làm động từ thì đi thẳng với người: email him, không có “to”.
emphasize => “Emphasize” đi thẳng với điều được nhấn mạnh, không có “on”.
empty => “Empty” ở đây là động từ: đổ hết ra cho trống.
encourage => “Encourage” là khuyến khích. Đi với người thì “encourage someone to” + động từ.
end => “End” là kết thúc theo giờ. “Finish” là làm cho xong.
enjoy => Sau “enjoy” là danh từ hoặc V-ing, không dùng “to” + động từ.
ensure => “Ensure” là bảo đảm chắc chắn. Nói thường ngày thì dùng “make sure”.
establish => Dùng “establish” vì đặt ra để dùng lâu dài. “Set” ngắn gọn, ít trang trọng hơn.
evaluate => Dùng “evaluate” vì cân nhắc theo tiêu chí trước khi quyết định. “Check” không có ý này.
exceed => “Exceed” là vượt quá mức đề ra, trang trọng hơn “beat”.
expect => “Expect” là đoán là sẽ xảy ra. “Hope” là mong muốn.
explain => “Explain” + điều cần giải thích. Không nói “explain me”.
facilitate => “Facilitate” là giúp cho buổi làm việc diễn ra trôi chảy, không phải tự quyết định.
feel/felt/felt => Sau “feel” là tính từ, không phải trạng từ.
file => “File” ở đây là tài liệu.
finalize => “Finalize” là chốt bản cuối, không sửa nữa. “Finish” chỉ là làm xong.
find/found/found => Dùng “find” vì đã tìm thấy. Còn đang tìm thì dùng “look for”.
finish => Dùng “finish” vì nói chuyện làm xong hằng ngày. Báo cáo, email thì hay dùng “complete”.
fire => “Fire” ở đây là đuổi việc, thân mật. Trang trọng hơn là “dismiss”.
fix => Dùng “fix” vì làm cho thứ đang hỏng chạy lại. Câu đố, bài toán thì dùng “solve”.
follow => “Follow” là làm theo quy định hoặc hướng dẫn.
forget/forgot/forgotten => “Forget” + vật: quên không nhớ hoặc không mang.
forward => “Forward” là chuyển tiếp email nhận được. “Send” là gửi nói chung.
freelance => “Freelance” ở đây là động từ: làm tự do, không thuộc công ty nào.
gain => “Gain” là có thêm dần dần: gain experience, gain skills.
get/got/got => “Get” là nhận được, có được. Trang trọng hơn là “receive”.
give/gave/given => “Give” + người + vật, không cần “to” ở giữa.
grab => “Grab” là lấy nhanh, ăn nhanh. Cách nói thân mật.
greet => “Greet” là chào khi gặp. Đi thẳng với người, không có “to”.
grow/grew/grown => “Grow” + business: làm cho phát triển lớn hơn.
handle => Dùng “handle” vì xử lý một việc hay tình huống cụ thể. Điều hành lâu dài thì dùng “manage”.
hate => “Hate” là rất ghét, mạnh hơn “dislike”.
have/had/had => “Have” là có. He/She thì đổi thành “has”.
help => “Help” đi thẳng với người: help him, không có “for”.
highlight => “Highlight” là làm nổi bật điểm quan trọng.
hire => “Hire” là tuyển người vào làm. Nhà, xe thì dùng “rent”.
host => “Host” ở đây là động từ: đứng ra tổ chức, làm chủ nhà.
identify => Dùng “identify” vì tìm ra và gọi đúng tên vấn đề. “Find” chung chung hơn.
implement => Dùng “implement” vì kế hoạch được đưa vào làm thật. “Do a plan” nghe sai.
impress => “Impress” + người: gây ấn tượng tốt với ai, không có “with” ở giữa.
improve => Dùng “improve” vì làm cho tốt hơn cái đang có. Đã có ý “hơn” nên không cần “better”.
introduce => “Introduce” ở đây là bắt đầu áp dụng cái mới, không phải giới thiệu người.
invite => “Invite” + người + to + sự kiện.
iron => “Iron” ở đây là động từ: ủi. Đọc là /ˈaɪərn/.
join => “Join” đi thẳng với nhóm hoặc cuộc họp, không có “with”.
keep/kept/kept => “Keep” là giữ ở nguyên trạng thái đó.
know/knew/known => “Know” là động từ chỉ trạng thái, không dùng ở dạng -ing.
label => Dùng danh từ “label” làm động từ, tiếng Anh hay làm vậy cho gọn: dán nhãn = label.
last => “Last” ở đây là động từ: kéo dài.
laugh => “Laugh” là cười thành tiếng. “Smile” là mỉm cười.
lead/led/led => “Lead” là dẫn dắt, đứng đầu. Quá khứ là “led”.
learn => “Learn” là học và nắm được. “Study” là ngồi học.
leave/left/left => “Leave” là rời đi. Không cần “from” trước nơi rời đi.
lift => “Lift” là nhấc lên cao. “Carry” là mang đi.
like => “Like” là động từ chỉ cảm xúc, không dùng ở dạng -ing.
load => “Load … onto” là chất hàng lên. Ngược lại là “unload”.
lock => “Lock” là khóa. “Close” chỉ là đóng.
look => “Look” + tính từ: trông có vẻ.
lose/lost/lost => “Lose” là làm mất. “Miss” là lỡ. Viết một chữ “o”, đừng nhầm với “loose”.
love => “Love” mạnh hơn “like”: rất thích.
maintain => Dùng “maintain” vì giữ ổn định suốt thời gian dài. “Keep” thân mật hơn.
make/made/made => “Make” dùng khi tạo ra thứ mới. “Do” dùng cho công việc nói chung.
manage => Dùng “manage” vì phải điều hành nhiều thứ cho trôi chảy. Xử lý một việc cụ thể thì dùng “handle”.
meet/met/met => “Meet” đi thẳng với người, không cần “with” khi là gặp gỡ thông thường.
meet with => “Meet with” là họp với ai.
monitor => Dùng “monitor” vì theo dõi liên tục. Xem một lần thì dùng “check”.
mop => “Mop” là lau bằng cây lau nhà. “Sweep” là quét.
move => “Move” là di chuyển, dời chỗ.
mute => “Mute” là tắt tiếng thông báo, không phải rời nhóm.
nap => “Nap” là ngủ ngắn ban ngày. “Sleep” là ngủ nói chung.
need => “Need” là động từ chỉ trạng thái, không dùng ở dạng -ing.
negotiate => “Negotiate” là thương lượng để hai bên cùng đồng ý. Đàm phán với ai thì dùng “with”.
notice => “Notice” là nhận ra, để ý thấy.
notify => “Notify” là báo chính thức. Đi thẳng với người: notify everyone, không có “to”.
obey => “Obey” là tuân theo, mạnh hơn “follow”.
offer => “Offer” là chủ động đề nghị cho. Người nhận có thể từ chối.
open => Dùng “open” cho cả cửa, file và cửa hàng. Bật thiết bị thì phải là “turn on”.
order => “Order” ở đây là đặt hàng, gọi món. Không cần “for” trước món đồ.
organize => Dùng “organize” khi sắp xếp có trật tự hoặc đứng ra tổ chức. Chuẩn bị nội dung thì dùng “prepare”.
pack => “Pack” là xếp đồ vào túi. Ngược lại là “unpack”.
park => “Park” ở đây là động từ: đỗ xe.
participate => “Participate” luôn cần “in”. Cùng nghĩa với “take part in”.
pay/paid/paid => “Pay” + người hoặc hóa đơn. Trả tiền cho món đồ thì “pay for”.
plan => “Plan” là lên kế hoạch trước khi làm.
post => “Post” ở đây là dán hoặc đăng thông báo.
postpone => “Postpone” là dời lại sau. “Cancel” là hủy hẳn.
practice => “Practice” là luyện đi luyện lại. Sau nó là danh từ hoặc V-ing.
praise => “Praise” là khen. Đi thẳng với người. Khen về điều gì thì thêm “for”.
prefer => “Prefer” là thích hơn khi so giữa các lựa chọn.
prepare => Dùng “prepare” + vật khi mình tự làm ra nó. Sẵn sàng cho một sự kiện thì “prepare for”.
present => Dùng “present” vì trình bày trước người khác. Động từ nhấn âm hai, danh từ nhấn âm đầu.
press => “Press” là nhấn nút. “Push” là đẩy.
print => Dùng “print” vì cần bản giấy. Bản giấy in ra gọi là “copy”, không gọi là “print”.
produce => “Produce” ở đây là tạo ra kết quả.
promote => “Promote” ở đây là thăng chức cho ai.
proofread/proofread/proofread => “Proofread” là đọc soát lỗi chính tả, câu chữ.
propose => “Propose” là đề xuất chính thức. “Suggest” nhẹ hơn, chỉ là gợi ý.
provide => “Provide” là cung cấp. Trang trọng hơn “give”.
quit/quit/quit => “Quit” là nghỉ hẳn, thân mật. Trang trọng hơn là “resign”.
read/read/read => “Read” viết giống nhau ở mọi thì, nhưng quá khứ đọc là /red/.
receive => Dùng “receive” vì nghe trang trọng hơn “get”, hợp với email và báo cáo.
recognize => “Recognize” ở đây là ghi nhận thành tích.
recommend => Dùng “recommend” vì khuyên dựa trên đánh giá. “Suggest” nhẹ hơn, chỉ là gợi ý.
recycle => “Recycle” là tái chế, không phải vứt bỏ.
relax => “Relax” là thư giãn. “Rest” là nghỉ cho lại sức.
remember => “Remember” là vẫn nhớ. “Remind” là nhắc người khác nhớ.
remind => “Remind” là nhắc người khác. “Remember” là tự mình nhớ.
repair => “Repair” là sửa đồ hỏng, trang trọng hơn “fix”.
repeat => “Repeat” là nói lại. Đã có “re-” nên không thêm “again”.
replace => “Replace” là thay cái cũ bằng cái khác.
represent => “Represent” là đại diện cho. Đi thẳng với công ty, không có “for”.
request => Dùng “request” vì lịch sự, trang trọng hơn “ask for”. Động từ này không cần “for”.
reschedule => “Reschedule” là đổi sang lịch khác. “Cancel” là hủy hẳn.
reserve => “Reserve” là đặt giữ chỗ trước, trang trọng hơn “book”.
resolve => Dùng “resolve” vì giải quyết dứt điểm, hay đi với “issue, conflict, complaint”. Trang trọng hơn “solve”.
respect => “Respect” là tôn trọng. Đi thẳng với người.
respond => “Respond” cần “to” trước thứ mình trả lời. Trang trọng hơn “answer”.
rest => “Rest” là nghỉ cho lại sức. Trước khoảng thời gian thì dùng “for”.
restart => “Restart” là khởi động lại. “Re-” nghĩa là làm lại.
retire => “Retire” là nghỉ hưu. “Resign” là xin thôi việc.
return => “Return” + vật là trả lại. “Return from” là trở về từ đâu.
review => Dùng “review” vì xem kỹ để đánh giá. Chỉ xem nhanh đúng hay sai thì dùng “check”.
revise => Dùng “revise” vì sửa lại sau khi có góp ý. Chỉ thêm thông tin mới thì dùng “update”.
run/ran/run => “Run” với máy móc là chạy, hoạt động.
save => “Save” là lưu lại. Với tiền thì nghĩa là tiết kiệm.
scan => Dùng “scan” vì chuyển giấy thành file. “Copy” thì vẫn ra giấy.
schedule => Dùng “schedule” vì gắn với ngày giờ cụ thể. “Plan” thì chưa chắc có giờ.
seem => “Seem” + tính từ: có vẻ như.
sell/sold/sold => “Sell” là bán. Danh từ là “sale”.
send/sent/sent => “Send” + vật + to + người, hoặc “send” + người + vật.
serve => “Serve” là phục vụ. Đi thẳng với khách, không có “for”.
share => Dùng “share” vì muốn mọi người cùng biết. Với ai thì thêm “with”. “Send” chỉ là gửi đi.
shred => Dùng “shred” vì giấy có thông tin cần giữ kín nên phải cắt vụn. Vứt thường thì “throw away”.
sign => “Sign” là ký tên. Danh từ là “signature”.
skip => “Skip” là cố ý bỏ qua. “Miss” là lỡ, không cố ý.
smile => “Smile” là mỉm cười. “Laugh” là cười thành tiếng.
solve => Dùng “solve” vì tìm ra lời giải cho “problem/issue”. Đồ vật hỏng thì dùng “fix”.
staple => Dùng “staple” vì ghim bằng kim bấm. Kẹp bằng kẹp giấy thì dùng “clip”.
start => Dùng “start” vì tự nhiên trong lời nói hằng ngày. “Begin” trang trọng hơn.
stop => “Stop” + V-ing là ngừng việc đang làm.
streamline => “Streamline” là tinh giản quy trình, bỏ bước thừa.
strengthen => “Strengthen” là làm mạnh thêm. Tính từ “strong”, danh từ “strength”.
stretch => “Stretch” là vươn vai, giãn người.
study => “Study for” là học để thi hoặc lấy bằng.
submit => Dùng “submit” vì nộp chính thức cho người duyệt. “Send” chỉ là gửi.
suggest => “Suggest” là gợi ý nhẹ nhàng. Đi với danh từ hoặc V-ing, không dùng “to”.
summarize => “Summarize” là tóm tắt ý chính. Danh từ là “summary”.
supervise => “Supervise” là giám sát trực tiếp người làm. “Manage” rộng hơn.
support => “Support” là hỗ trợ. Đi thẳng với người hoặc việc, không có “for”.
sweep/swept/swept => “Sweep” là quét. “Mop” là lau ướt.
swipe => Dùng “swipe” vì kéo thẻ qua máy. Chạm thẻ vào máy thì dùng “tap”.
take/took/taken => “Take” là lấy hoặc mang đi. “Bring” là mang đến.
teach/taught/taught => “Teach” + người hoặc môn: dạy. “Learn” là học.
text => “Text” ở đây là động từ: nhắn tin. Đi thẳng với người, không có “to”.
thank => “Thank” + người: động từ, không có -s. “Thanks” là lời cảm ơn.
tidy => “Tidy” là dọn cho gọn. “Clean” là làm cho sạch.
track => “Track” là theo dõi diễn biến qua từng mốc.
train => “Train” ở đây là đào tạo, không phải tàu hỏa.
trust => “Trust” là tin tưởng. Đi thẳng với người.
type => “Type” là gõ phím. “Write” là viết nói chung.
unload => “Unload” là dỡ hàng xuống. “Un-” nghĩa là làm ngược lại.
update => Dùng “update” vì giữ cái cũ và thêm thông tin mới. Đổi hẳn thì dùng “change”.
upload => “Upload” là tải lên. Ngược lại là “download”.
use => “Use” là dùng. Tiếng Anh cần nêu rõ dùng cái gì.
verify => Dùng “verify” vì đối chiếu với bằng chứng. Chặt chẽ hơn “check”.
visit => Dùng “visit” đi thẳng với nơi chốn vì đã có nghĩa “đến thăm”, nên không thêm “to”.
wait => “Wait” cần “for” trước người hoặc vật mình đợi.
understand/understood/understood => “Understand” là động từ chỉ trạng thái, không dùng ở dạng -ing.
want => “Want” là muốn. Trang trọng hơn thì dùng “would like”.
wash => “Wash” là rửa, giặt bằng nước. “Clean” rộng hơn.
watch => “Watch” là xem thứ chuyển động như video. “See” là nhìn thấy.
water => “Water” ở đây là động từ: tưới nước.
wave => “Wave” là vẫy tay.
wear/wore/worn => “Wear” là đang mặc, đeo. Hành động mặc vào là “put on”.
welcome => “Welcome” ở đây là động từ, đi thẳng với người.
work => “Work” ở đây là động từ: làm việc, hoặc hoạt động tốt khi nói về máy.
write/wrote/written => “Write” + thứ được viết. Viết cho ai thì “write to”.
yawn => “Yawn” là ngáp. Danh từ và động từ giống nhau.
appear => “Appear” là xuất hiện hoặc có vẻ.
do/did/done => “Do” dùng cho công việc, nhiệm vụ nói chung.
draft => “Draft” là soạn bản nháp.
hope => “Hope for” + điều mình mong.
hang/hung/hung => “Hang” là treo.
put/put/put => “Put” là đặt, để.
raise => “Raise” luôn cần tân ngữ: nâng cái gì lên.
reach => “Reach” đi thẳng với đích đến, không có “to”.
say/said/said => “Say” + lời nói ra. “Tell” + người nghe.
set/set/set => “Set” là đặt ra.
sit/sat/sat => “Sit” là ngồi.
speak/spoke/spoken => “Speak” trang trọng hơn “talk”.
spend/spent/spent => “Spend” dùng cho cả tiền và thời gian.
stay => “Stay” là ở lại, giữ nguyên.
switch => “Switch on/off” là bật, tắt.
talk => “Talk” là nói chuyện hai chiều.
try => “Try” là cố gắng.
turn => “Turn on/off” là bật, tắt.
walk => “Walk” là đi bộ.
come/came/come => “Come” là đi về phía người nói hoặc nơi đang nhắc đến. “Go” là đi ra xa.
go/went/gone => “Go” là đi, rời chỗ đang đứng.
apply => “Apply” là nộp đơn.
begin/began/begun => “Begin” trang trọng hơn “start”.
break/broke/broken => “Break” là làm hỏng, phạm.
agree => “Agree” là đồng ý.
miss => “Miss” là lỡ mất.
book => “Book” ở đây là đặt trước.
pick => “Pick” là chọn.
reply => “Reply” cần “to” trước thứ mình trả lời.
focus => “Focus on” là tập trung vào.
show/showed/shown => “Show” + người + vật.
supply => “Supply” là cung cấp.
proceed => “Proceed” là tiến hành tiếp.
launch => “Launch” là chính thức ra mắt.
result => “Result in” là dẫn đến.
volunteer => “Volunteer to” là tự nguyện làm.
stand/stood/stood => “Stand” là đứng.
fill => “Fill” là làm đầy. Điền đơn thì nói “fill out”.
conduct => “Conduct” là tiến hành, trang trọng hơn “do”.
congratulate => “Congratulate” đi thẳng với người.
lend/lent/lent => “Lend” là cho mượn.
compile => “Compile” là tổng hợp.
`;

// ---------- đọc bảng ----------
const rows=s=>s.trim().split('\n').map(l=>{const i=l.indexOf(' => ');return [l.slice(0,i),l.slice(i+4)]});
const rules=s=>rows(s).map(([p,t])=>({re:new RegExp('(?:^|(?<=[\\s]))(?:'+p+')(?![\\w-])','i'),t}));
const DOUBLE=/^(plan|submit|stop|swap|nap|chat|mop|nod|quit|run|put|set|get|sit|grab|prefer|begin|skip|forget|shred)$/;
const ing=v=>DOUBLE.test(v)?v+v.slice(-1)+'ing':/[^eoy]e$/.test(v)?v.slice(0,-1)+'ing':v+'ing';
const es=v=>v==='have'?'has':/(s|sh|ch|x|o)$/.test(v)?v+'es':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v+'s';
const ed=v=>DOUBLE.test(v)?v+v.slice(-1)+'ed':/e$/.test(v)?v+'d':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ied':v+'ed';
const FORM=new Map(),NOTE={}; // FORM: dạng trong câu → {v: nguyên mẫu, f: base | s | past | ing | pp}
for(const [k,t] of rows(VERBS)){
  const [v,past=ed(v),pp=past]=k.split('/');if(NOTE[v])continue;NOTE[v]=t;
  for(const [w,f] of [[v,'base'],[es(v),'s'],[past,'past'],[ing(v),'ing'],[pp,'pp']])if(!FORM.has(w))FORM.set(w,{v,f});
}
for(const v of 'badge bike carpool clock dream hand hang note own pitch punch shake smile swap worry apologize resign transfer disagree adjust deal beat wake throw search listen nod deserve'.split(' '))
  for(const [w,f] of [[v,'base'],[es(v),'s'],[ed(v),'past'],[ing(v),'ing']])if(!FORM.has(w))FORM.set(w,{v,f});
const P=rules(PHRASES),R=rules(PATTERNS),B=rules(BASICS);

// ---------- tìm động từ chính ----------
const PRON=/^(i|you|we|they|he|she|it)$/,BE=/^(am|is|are|was|were)$/,FREQ=/^(always|usually|never|often|sometimes|successfully|clearly|finally|already|not)$/;
function parse(en){
  const raw=en.replace(/[?.]$/,'').split(' '),w=raw.map(x=>x.toLowerCase());
  const at=(i,kind,extra)=>({raw,w,i,kind,f:FORM.get(w[i]),...extra});
  const skip=i=>{while(FREQ.test(w[i]))i++;return i};
  if(w[0]==='please')return at(1,'please');
  if(/^(can|could)$/.test(w[0]))return at(2,w[0]+w[1]);
  if(/^(i'm|she's|he's|we're|they're|you're)$/.test(w[0]))return at(1,/ing$/.test(w[1])?'ing':'be');
  let i=-1;
  if(PRON.test(w[0]))i=skip(1);
  else if(/^(my|our|the|that|this|their)$/.test(w[0])){ // chủ ngữ nhiều từ: động từ là từ chia thì đầu tiên
    for(let j=2;j<w.length&&i<0;j++){const f=FORM.get(w[j]);if(BE.test(w[j])||/^(isn't|has|have)$/.test(w[j])||f&&(f.f==='past'||f.f==='s'&&w[j]!=='lights'&&w[j]!=='supplies'))i=j}
    if(w[1]==='is')i=1;
  }
  if(i<0)return {raw,w,i,kind:''};
  if(/^(don't|doesn't|didn't)$/.test(w[i]))return at(i+1,'neg',{aux:w[i]});
  if(w[i]==='should')return at(i+1,'should');
  if(w[i]==="isn't")return at(i+1,'ing');
  if(BE.test(w[i])){
    if(/^(was|were)$/.test(w[i]))return at(i,'was');
    const j=skip(i+1);
    if(w[j]==='going'&&w[j+1]==='to')return at(j+2,'goingto');
    return /ing$/.test(w[j])?at(j,'ing'):at(i,'be');
  }
  if(/^(has|have)$/.test(w[i])){const j=skip(i+1),f=FORM.get(w[j]);if(f&&/^(past|pp)$/.test(f.f)&&w[j]!=='read')return at(j,'perfect')}
  const f=FORM.get(w[i]);
  if(f&&f.f==='past'&&!(f.v===w[i]))return at(i,'past');
  return at(i,/^(he|she|it|my|our|the|that|this)$/.test(w[0])?'s':'base');
}

const STATE=/^(have|need|want|know|like|love|hate|trust|respect|prefer|own|feel|seem|worry|hope|enjoy|dislike|admire|look|understand|deserve)$/;
const WHEN=/\b(yesterday|last \w+|this morning|just now|earlier this year|recently)\b/i;
function tense(p,en,noted){ // noted: động từ chính đã có ghi chú riêng
  const {w,raw,i,f}=p,v=f&&f.v,now=(en.match(/\b(right now|now|today|tonight|this (?:week|year)|next (?:week|year)|tomorrow)$/i)||[])[0];
  const habit=(en.match(/\b(every day|daily|usually|always|sometimes|on weekends|five days a week|every \w+)\b/i)||[])[0];
  const sub=raw[0];
  switch(p.kind){
    case 'please': return {k:'Please '+raw[1],t:'Câu nhờ bắt đầu bằng động từ nguyên mẫu, không có chủ ngữ. “Please” làm câu lịch sự hơn.'};
    case 'canyou': return {k:'Can you',t:'Câu nhờ thường ngày, thân thiện. “Could you” thì lịch sự hơn. Theo sau là động từ nguyên mẫu.'};
    case 'couldyou': return {k:'Could you',t:'Câu nhờ lịch sự, hợp với sếp và khách hàng. “Could” ở đây không phải quá khứ.'};
    case 'cani': return {k:'Can I',t:'Xin phép làm gì. Cần trang trọng hơn thì dùng “May I” hoặc “Could I”.'};
    case 'canwe': return {k:'Can we',t:'Đề nghị cùng làm gì, nghe nhẹ hơn “We must”. Theo sau là động từ nguyên mẫu.'};
    case 'neg': return {k:p.aux+' '+raw[i],t:`Phủ định: thêm “${p.aux}”, động từ trở về nguyên mẫu${p.aux==="doesn't"?', không còn -s':''}.`};
    case 'should': return {k:'should '+raw[i],t:'“Should” + động từ nguyên mẫu: nên làm gì, là lời khuyên nhẹ.'};
    case 'goingto': return null; // đã có trong PHRASES
    case 'be': {
      const n=w[0].includes("'")?1:i+1,k=raw[n-1];
      if(/^(a|an|my|our)$/.test(w[n])||/^the (best|new)/.test(w.slice(n,n+2).join(' ')))return {k,t:'“Be” (am/is/are) ở đây nghĩa là “là”: ai là ai, cái gì là gì.'};
      if(/^(at|in|on|here)$/.test(w[n])||w[n]==='not'&&/^(here|in)$/.test(w[n+1]))return {k,t:'“Be” (am/is/are) + nơi chốn: đang ở đâu. Không cần động từ “ở” riêng.'};
      return {k,t:'Tiếng Việt nói “tôi bận”, tiếng Anh phải có “be” (am/is/are) trước tính từ.'};
    }
    case 'was': return {k:raw[i],t:'“Was” là quá khứ của “is/am”: chuyện đã qua.'};
    case 'ing': return {k:(w[0].includes("'")?raw[0]:raw[i-1])+' '+raw[i],t:!now||/now$/.test(now)?'“Be” + V-ing: việc đang diễn ra'+(now?`, có “${now}” báo hiệu.`:' hoặc đang làm dở.'):`“Be” + V-ing: việc đang làm hoặc đã lên lịch cho “${now}”.`};
    case 'perfect': return {k:raw.slice(raw.findIndex(x=>/^ha(s|ve)$/i.test(x)),i+1).join(' '),t:'“Have/has” + V3: việc đã xong và kết quả còn đến giờ, không nêu thời điểm cụ thể.'};
    case 'past': {const m=(en.match(WHEN)||[])[0];return {k:raw[i],t:`Quá khứ của “${v}”, vì việc đã xảy ra${m?`: có “${m}” báo hiệu`:''}.`}}
    case 's': case 'base': {
      if(!f)return null;
      if(v==='quit'&&p.kind==='base')return {k:raw[i],t:'“Quit” viết giống nhau ở hiện tại và quá khứ. Ở đây là đã bỏ rồi.'};
      const s=p.kind==='s'?`Thêm -s vì chủ ngữ là ${PRON.test(w[0])?`“${sub}”`:'số ít'}. `:'';
      if(now&&!STATE.test(v)&&!/(part|full) time|two jobs/.test(en))return {k:raw[i],t:`${s}Việc đang hoặc sắp làm thì đời thường hay nói “${sub==='I'?"I'm":sub+(/^(He|She)$/.test(sub)?"'s":"'re")} ${ing(v)}” hơn.`};
      if(habit)return {k:raw[i],t:`${s}Hiện tại đơn vì là thói quen: có “${habit}”.`};
      if(STATE.test(v)&&noted)return s?{k:raw[i],t:s.trim()}:null;
      if(STATE.test(v))return {k:raw[i],t:`${s}Hiện tại đơn vì nói cảm xúc, nhu cầu hoặc trạng thái.`};
      return {k:raw[i],t:`${s}Hiện tại đơn: nói việc thường làm, hoặc kể một việc ngắn gọn.`};
    }
  }
  return null;
}

// ---------- chọn ghi chú cho một câu ----------
window.workWhy=function(en,level){
  const s=en.replace(/[?.]$/,''),p=parse(en),out=[],spans=[];
  const find=(list,max)=>{
    for(const r of list){
      if(out.length>=max)return;
      const m=r.re.exec(s);if(!m)continue;
      const a=m.index,b=a+m[0].length;
      if(spans.some(([x,y])=>a<y&&x<b)||out.some(o=>o.t===r.t))continue; // mỗi chỗ trong câu chỉ giải thích một lần
      spans.push([a,b]);out.push({k:m[0].trim(),t:r.t});
    }
  };
  const basic=level==='a1'||level==='a2';
  // A1, A2 luôn có ghi chú về thì. B1, B2: thì quá khứ đã quen nên chỉ thêm khi còn chỗ
  const max=tense(p,s)&&(basic||p.kind!=='past')?2:3;
  find(P,2);
  if(p.f&&NOTE[p.f.v]&&out.length<max){
    const a=p.raw.slice(0,p.i).join(' ').length+(p.i?1:0),b=a+p.raw[p.i].length;
    if(!spans.some(([x,y])=>a<y&&x<b)){spans.push([a,b]);out.push({k:p.raw[p.i],t:NOTE[p.f.v]})}
  }
  find(R,max);
  find(B,basic?max:2);
  const tn=tense(p,s,out.some(o=>o.t===(p.f&&NOTE[p.f.v])||/^(Sau )?“(Need to|Want to|enjoy|Look|feel|Seem|Prefer|Have)/.test(o.t)));
  if(tn&&out.length<(basic||p.kind!=='past'?3:2))out.push(tn);
  return out;
};
Object.assign(window.workWhy,{FORM,parse}); // work-phrases-collocations.js dùng chung
})();
