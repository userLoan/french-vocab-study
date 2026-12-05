/* ================= Reading: bài đọc trong các file BTVN trên Canva ================= */
const RLINK={
 b2:["BTVN sau buổi 2","https://www.canva.com/d/uDCDNyVoONPr-BO"],
 b3:["BTVN sau buổi 3","https://www.canva.com/d/1uM3HbnH_kw25WT"],
 b5:["BTVN sau buổi 5","https://www.canva.com/d/bJvtobhBf3jjMiN"],
 b6:["BTVN sau buổi 6","https://www.canva.com/d/fWY-qbOr3ZyMrLt"],
 b7:["BTVN sau buổi 7","https://www.canva.com/d/A8NV7g6h-VfnW1J"],
 b8:["BTVN sau buổi 8","https://www.canva.com/d/8jVrElKdQm1fpxR"],
 b9:["BTVN sau buổi 9","https://www.canva.com/d/EF5PsQBg4D6KpIf"],
 t10:["BT tự học tuần 10","https://www.canva.com/d/JK8hWLudRA-K_e4"],
 t11:["Bài tập tự học tuần 11","https://www.canva.com/d/-GFMbYNGtVYytNW"],
 b12:["BTVN sau buổi 12","https://www.canva.com/d/Z5Emn56vS3qyYad"]
};
/* fr: bản gốc tiếng Pháp (chỉ có khi chữ được gõ sẵn trên Canva)
   vi: bản dịch em tự làm trên Canva (giữ nguyên giọng của em); viRef:1 = bản dịch tham khảo do Claude viết
   qa: câu hỏi / ý chính và đáp án em đã làm
   vocab: [tiếng Pháp, nghĩa] */
const READS=[
{id:"r-chat-sanae",b:"b2",topic:"Giới thiệu bản thân",kind:"Đoạn chat",title:"Sanae et Vincent",
 gist:"Hai bạn giới thiệu trên nhóm chat: tên, tuổi, quốc tịch, sở thích.",
 qa:[["Sanae","Nhật Bản · 23 tuổi · âm nhạc, phim và thể thao"],["Vincent","Thụy Sĩ · 25 tuổi · nghệ thuật, ngôn ngữ"]],
 vocab:[["la nationalité","quốc tịch"],["l'âge (m)","tuổi"],["les langues (f)","ngôn ngữ"],["j'aime bien","tôi khá thích"],["j'aime beaucoup les langues","tôi rất thích ngôn ngữ"],["j'écoute des podcasts en allemand","tôi nghe podcast bằng tiếng Đức"],["en + ngôn ngữ","bằng tiếng…"],["j'essaie de comprendre","tôi cố gắng hiểu"],["apprendre → j'apprends","học"],["je ne comprends pas","tôi không hiểu"],["on se voit","gặp lại nhé"],["à bientôt","hẹn sớm gặp lại"]]},

{id:"r-festival",b:"b3",topic:"Sở thích & giải trí",kind:"Hội thoại",title:"Tu aimes le cinéma ?",
 src:"Édito A1, page 34, B : Tu aimes le cinéma ? (piste 31)",
 gist:"Anaïs, Romain và Manon gặp nhau trước rạp, nói về những gì mình thích và ghét rồi mua 3 vé xem Festival du film de montagne.",
 fr:[["Anaïs","Salut Romain !"],["Romain","Salut Anaïs ! Ça va ?"],["Anaïs","Oui et toi ?"],["Romain","Très bien… Anaïs, Manon. Manon, Anaïs."],["Manon","Enchantée !"],["Anaïs","Oh ! C'est le Festival du film de montagne ! J'adore le cinéma et la montagne !"],["Romain","Moi aussi mais Manon, elle n'aime pas la neige et elle déteste skier."],["Anaïs","Tu n'aimes pas le sport ?"],["Manon","J'aime le sport ! La marche, la natation, la danse, mais je déteste le ski."],["Anaïs","Mais tu aimes le cinéma."],["Manon","Oui, j'aime le cinéma et les films de montagne."],["Guichetière","Madame ?"],["Anaïs","Trois places pour le Festival du film de montagne, s'il vous plaît."]],
 qa:[["Romain, Anaïs et Manon parlent…","c. de cinéma et de sport"],["Ils demandent trois places pour le Festival du film de montagne.","Vrai"],["Pour exprimer ses goûts","J'aime le sport ♥ · J'adore le cinéma ♥♥ · Elle déteste skier ✗✗"],["Et vous ?","J'aime la musique. Je déteste le sport."]],
 vi:`A: Chào xìn Romain
R: Chào Anaïs, khỏe khum?
A: Khỏe lém. Giới thiệu đôi bên (A đây là Manon, Manon đây là A)
M: Rất vui khi gặp bây
A: Ồ, đây là liên hoan phim về núi. Tôi thích phim ảnh và núi non
R: Mình cũng thích, nhưng Manon thì cổ không thích tuyết và cổ ghét trượt tuyết (ôi Manon!!)
A: Bạn không thích môn thể thao nào?
M: Tui thích thể thao, đi bộ, bơi, nhảy múa
A: Nhưng bà thích điện ảnh mà
M: Đúng, tui thích điện ảnh và phim về núi
L: Thưa miss
A: 3 vé xem liên hoan phim về núi, please`,
 vocab:[["la montagne","núi"],["la neige / il neige","tuyết / tuyết rơi"],["détester + nom / V-inf","ghét"],["le ski","môn trượt tuyết"],["skier","trượt tuyết"],["la marche","đi bộ"],["se promener","đi dạo"],["la natation","môn bơi"],["la danse","môn nhảy"],["j'aime la musique","tôi thích âm nhạc"],["je déteste le sport","tôi ghét thể thao"],["enchanté(e)","rất vui được gặp"],["une place","một vé, một chỗ"],["ne … pas","không (phủ định)"],["participer à","tham gia"]],
 note:"ne…pas = not: elle n'aime pas la neige, tu n'aimes pas le sport ?"},

{id:"r-quartier",b:"b3",topic:"Nơi ở",kind:"Đoạn chat",title:"Il est bien, ton quartier !",
 src:"Édito A1, unité 2 « Près de moi », Compréhension écrite",
 gist:"Milo (đang học ở Lyon) và Lina (sống ở Nice) nhắn tin kể về khu phố, căn hộ và những người sống cùng.",
 fr:[["Milo","Salut Lina ! Ça va ?"],["Lina","Salut Milo ! Oui, très bien et toi ? Tu habites où ?"],["Milo","Ça va bien ! Je suis à Lyon maintenant, à l'université Lumière."],["Lina","C'est super ! Et tu habites dans un quartier sympa ?"],["Milo","Oui, dans le quartier Saint-Jean. C'est très sympa !"],["Lina","C'est beau ! Moi, j'habite à Nice !"],["Milo","Oh ! C'est bien ! À Nice, il y a la mer, la plage. Et tu habites où à Nice ?"],["Lina","J'habite un appartement avec des amies, Mira et Julie. On habite dans une rue calme. C'est la rue Mantega."],["Milo","Elles sont super les photos ! Ah ! Vous avez une guitare ?"],["Lina","Deux guitares ! Et un piano. Ce sont les instruments de musique de Julie et de Mira."]],
 vi:`Milo: Chào Lina! Khỏe không?
Lina: Chào Milo! Ừ, khỏe lắm, còn cậu? Cậu sống ở đâu?
Milo: Mình ổn! Giờ mình ở Lyon, học ở đại học Lumière.
Lina: Tuyệt quá! Thế cậu sống ở khu phố dễ chịu không?
Milo: Có, ở khu Saint-Jean. Rất dễ chịu!
Lina: Đẹp ghê! Còn mình sống ở Nice!
Milo: Ồ! Hay đấy! Ở Nice có biển, có bãi biển. Thế cậu sống ở đâu trong Nice?
Lina: Mình sống trong một căn hộ với mấy bạn gái, Mira và Julie. Bọn mình ở một con phố yên tĩnh, phố Mantega.
Milo: Ảnh đẹp quá! À! Các cậu có đàn guitar à?
Lina: Hai cây guitar! Và một cây piano. Đó là nhạc cụ của Julie và Mira.`,viRef:1,
 qa:[["Associez","Lina habite à Nice. · Milo habite à Lyon."],["Pourquoi Milo aime le quartier Saint-Jean ?","C'est très sympa !"],["Lina habite avec qui ?","avec des amies, Mira et Julie"],["Lina a un instrument de musique ?","Non ! Les guitares et le piano sont de Julie et de Mira."],["habiter à + thành phố","J'habite à Nice."],["habiter dans + khu vực cụ thể","J'habite dans un quartier sympa."]],
 vocab:[["Tu habites où ?","Bạn sống ở đâu?"],["le quartier","khu phố"],["sympa","dễ chịu, dễ thương"],["beau / belle","đẹp"],["il y a","có"],["la mer","biển (nước)"],["la plage","bãi biển"],["un appartement","căn hộ"],["un ami / une amie","bạn"],["avec qui ?","với ai?"],["une rue calme","một con đường yên tĩnh"],["une guitare / un piano","đàn guitar / đàn piano"],["ce sont…","đó là… (số nhiều)"],["maintenant","bây giờ"],["vivre → je vis","sống"],["petit pays ≠ grand pays","nước nhỏ ≠ nước lớn"],["bienvenue","chào mừng"]]},

{id:"r-arthur",b:"b3",topic:"Nơi ở",kind:"Transcription",title:"Allô, Manu ? C'est Arthur !",
 src:"Édito A1, page 36, L'essentiel : compréhension orale (piste 38)",
 gist:"Arthur gọi cho Manu: Arthur sống ở Bruxelles với Lucas, Manu sống ở Montreux với Laure. Ai thích gì, chơi nhạc cụ gì?",
 fr:[["Arthur","Allô, Manu ? C'est Arthur !"],["Manu","Salut Arthur ! Ça va ?"],["Arthur","Très bien ! J'habite en Belgique maintenant. J'étudie à l'université Saint-Louis, à Bruxelles."],["Manu","Ah… Et ça va, tu aimes Bruxelles ?"],["Arthur","J'adore la ville. Et j'habite dans un quartier sympa."],["Manu","Dans un appartement ?"],["Arthur","Oui, j'habite dans un appartement avec un ami. Il s'appelle Lucas. Nous aimons le cinéma et la musique, il a une guitare et moi, j'ai un piano. Et vous, vous habitez en Suisse avec Laure, à Montreux, c'est ça ?"],["Manu","Oui, on adore la montagne."],["Arthur","Et Laure aime les sports de montagne aussi ?"],["Manu","Elle déteste la marche mais elle aime skier."],["Arthur","Et tu marches avec qui ?"],["Manu","Je marche avec des amis."]],
 vi:`Arthur: Alô, Manu? Arthur đây!
Manu: Chào Arthur! Khỏe không?
Arthur: Khỏe lắm! Giờ mình sống ở Bỉ. Mình học ở đại học Saint-Louis, ở Bruxelles.
Manu: À… Thế ổn chứ, cậu thích Bruxelles không?
Arthur: Mình mê thành phố này. Và mình sống ở một khu phố dễ chịu.
Manu: Trong căn hộ à?
Arthur: Ừ, mình sống trong căn hộ với một người bạn. Cậu ấy tên Lucas. Bọn mình thích phim và nhạc, cậu ấy có đàn guitar còn mình có đàn piano. Còn các cậu, các cậu sống ở Thụy Sĩ với Laure, ở Montreux, đúng không?
Manu: Đúng, bọn mình mê núi.
Arthur: Thế Laure cũng thích các môn thể thao trên núi à?
Manu: Cô ấy ghét đi bộ nhưng thích trượt tuyết.
Arthur: Thế cậu đi bộ với ai?
Manu: Mình đi bộ với bạn bè.`,viRef:1,
 qa:[["Associez","Arthur et Lucas habitent en Belgique, à Bruxelles. · Manu et Laure habitent en Suisse, à Montreux."],["Pourquoi Arthur et Manu aiment leur lieu d'habitation ?","Arthur adore la ville (un quartier sympa). Manu et Laure adorent la montagne."],["Quels sont les loisirs d'Arthur et de Manu ?","Arthur : le cinéma et la musique. Manu : la marche."],["Quels sont les instruments de musique de Lucas et d'Arthur ?","Lucas : une guitare. Arthur : un piano."],["Quelle activité Laure n'aime pas ?","la marche"]],
 vocab:[["Allô ?","A lô? (nghe điện thoại)"],["en Belgique / en Suisse","ở Bỉ / ở Thụy Sĩ (en + nước giống cái)"],["à Bruxelles / à Montreux","ở Bruxelles / ở Montreux (à + thành phố)"],["étudier à l'université","học ở đại học"],["adorer","rất thích, mê"],["la ville","thành phố"],["Il s'appelle…","Cậu ấy tên là…"],["c'est ça ?","đúng không?"],["les sports de montagne","thể thao trên núi"],["marcher","đi bộ"],["les loisirs (m)","giải trí, thú vui"],["les instruments de musique","nhạc cụ"],["l'activité (f)","hoạt động"],["le lieu d'habitation","nơi ở"],["Quel / Quels / Quelle + nom","…nào? (hợp giống số với danh từ)"]]},

{id:"r-couple",b:"b3",topic:"Gia đình & tình cảm",kind:"Trang sách",title:"La vie de couple",
 gist:"Bài đọc trong sách Vocabulaire essentiel A1-A2: các giai đoạn của một mối quan hệ, từ tiếng sét ái tình đến ly dị và tái hôn.",
 vi:`tình cảm lứa đôi
giai đoạn rơi vào tiếng sét ái tình
đang yêu
mối quan hệ tình cảm
hẹn hò với ai đó
sống chung mà chưa kết hôn
sống chung với ai đó
kết hôn
chia tay
ly dị
tái kết hôn`,
 vocab:[["les concubins","người sống chung như vợ chồng"],["vivre ensemble","sống chung một mái nhà"],["sans être mariés","mà không kết hôn"],["pacsés","đã ký PACS (khế ước sống chung dân sự)"],["déclaré officiellement","đã khai báo chính thức"],["la vie commune","cuộc sống chung"],["mon / ma","của tôi"]]},

{id:"r-belle",b:"b3",topic:"Văn học Pháp",kind:"Văn học",title:"Belle du Seigneur",
 src:"Albert Cohen, Belle du Seigneur, Folio, Gallimard, (1968) 1998, p. 781.",
 gist:"Solal ghen khi Ariane nhắc đến Serge Dietsch, nhạc trưởng. Đoạn văn chơi chữ giữa le chef d'orchestre và un chef d'orchestre, giữa tu và vous.",
 fr:[["Solal","Dis son nom. Son nom, vite !"],["Ariane","Dietsch."],["Solal","Quelle nationalité ?"],["Ariane","Allemand."],["Solal","C'est bien ma chance. Son prénom ?"],["Ariane","Serge."],["Solal","Pourquoi, puisqu'il est allemand ?"],["Ariane","Sa mère était russe."],["Solal","Tu es au courant de tout, je vois. Qu'est-ce qu'il fait ?"],["Ariane","C'est le chef d'orchestre."],["Solal","Un chef d'orchestre."],["Ariane","Je ne comprends pas."],["Solal","Tu le défends déjà ?"],["Ariane","Je ne comprends pas ce que vous voulez dire."],["Solal","Parce qu'à moi on dit vous ?"],["Ariane","Je ne comprends pas ce que tu veux dire."],["Solal","Tu, comme à Dietsch ! Merci. Je vais t'expliquer, ma chérie. Pour toi, c'est le chef d'orchestre. Pour moi qui ne connais pas ce monsieur Verge, pardon Serge, ce n'est qu'un chef d'orchestre. Einstein, le physicien ! Freud, le psychanalyste."]],
 qa:[["le chef d'orchestre ≠ un chef d'orchestre","«le» = người nhạc trưởng nổi tiếng, ai cũng biết; «un» = chỉ là một nhạc trưởng nào đó. Solal cố tình hạ thấp Serge."],["vous → tu","Ariane lỡ nói vous với Solal nhưng nói tu với Dietsch, nên Solal càng ghen."]],
 vocab:[["le nom / le prénom","họ (tên) / tên"],["c'est bien ma chance","đúng là xui cho tôi"],["puisque","vì, bởi vì (đã rõ)"],["sa mère était russe","mẹ anh ta là người Nga (était = was)"],["être au courant de tout","biết hết mọi chuyện"],["le chef d'orchestre","nhạc trưởng"],["défendre","bênh vực"],["ce que vous voulez dire","điều anh muốn nói"],["expliquer","giải thích"],["ma chérie","em yêu"],["ne … que","chỉ là"],["le physicien","nhà vật lý"],["le psychanalyste","nhà phân tâm học"]]},

{id:"r-panier",b:"b5",topic:"Đi chợ & thực phẩm",kind:"Transcription",title:"Arnaud et Sonia font les courses",
 gist:"Arnaud mua giỏ rau củ quả trên mạng, Sonia đi chợ, cửa hàng phô mai, tiệm bánh và siêu thị.",
 qa:[["Sonia achète quoi au marché ?","les fruits, les légumes, la viande, le poisson"],["Où Sonia achète le fromage, le pain ?","à la fromagerie, à la boulangerie"],["Qu'est-ce qu'elle achète au supermarché ?","les céréales, le lait, les paquets de biscuits"],["Le panier d'Arnaud cette semaine ?","une salade, des tomates, des poivrons, des pêches"],["Arnaud a aussi dans son panier…","des œufs (6 œufs)"]],
 vocab:[["un panier","giỏ"],["en ligne","trên mạng"],["payer en espèces","trả tiền mặt"],["le marché","chợ"],["la fromagerie","cửa hàng phô mai"],["la boulangerie","tiệm bánh mì"],["le supermarché","siêu thị"],["les céréales (f)","ngũ cốc"],["un paquet de biscuits","một gói bánh quy"],["un poivron","ớt chuông"],["une pêche","quả đào"],["un œuf / des œufs","trứng"],["un fromage de chèvre","phô mai dê"]],
 note:"Chú ý chính tả: fromagerie (không phải formagerie)."},

{id:"r-toogood",b:"b5",topic:"Đi chợ & thực phẩm",kind:"Bài báo",title:"Ne pas jeter ! (Too Good To Go)",
 src:"Vie pratique : Ne pas jeter !",
 gist:"Ứng dụng chống lãng phí thực phẩm: cửa hàng bán rẻ giỏ đồ ăn còn dư cuối ngày, khách đặt và trả tiền online rồi đến lấy.",
 fr:[["","En général, dans les commerces, il reste des produits frais à la fin de la journée. Avec des applications comme Too Good To Go, les produits ne vont pas à la poubelle !"],["","L'application Too Good To Go : comment ça marche ?"],["1","Je télécharge l'application et je trouve les commerces partenaires dans ma ville, dans mon quartier (restaurants, boulangeries, supermarchés…)."],["2","Je réserve un panier (surprise !) dans un commerce et je paye en ligne (– 70 %) mon panier à emporter."],["3","Je vais chez le commerçant pour avoir mon panier. Pas de nourriture à la poubelle !"]],
 vi:`Thường thì ở các cửa hàng, cuối ngày vẫn còn thừa đồ tươi. Với những ứng dụng như Too Good To Go, đồ ăn không bị vứt vào thùng rác!
Ứng dụng Too Good To Go: hoạt động thế nào?
1. Tôi tải ứng dụng và tìm các cửa hàng đối tác trong thành phố, trong khu phố của tôi (nhà hàng, tiệm bánh, siêu thị…).
2. Tôi đặt một giỏ (bất ngờ!) ở một cửa hàng và trả tiền online (giảm 70%) cho giỏ mang đi.
3. Tôi đến cửa hàng để lấy giỏ. Không còn đồ ăn trong thùng rác!`,viRef:1,
 qa:[["a. Différents commerces utilisent l'application.","Vrai"],["b. Les clients choisissent les produits dans le panier.","Faux : le panier est une surprise."],["c. Les clients payent chez le commerçant.","Faux : ils payent en ligne."],["d. Avec l'application, les clients achètent de la nourriture à petits prix.","Vrai (– 70 %)"],["e. Les utilisateurs n'aiment pas mettre de la nourriture à la poubelle.","Vrai"]],
 vocab:[["jeter","vứt"],["la poubelle","thùng rác"],["il reste…","còn lại, còn thừa"],["les produits frais","đồ tươi"],["à la fin de la journée","cuối ngày"],["comment ça marche ?","hoạt động thế nào?"],["télécharger","tải về"],["un commerce / le commerçant","cửa hàng / người bán hàng"],["partenaire","đối tác"],["réserver","đặt trước"],["payer en ligne","trả tiền online"],["la nourriture","đồ ăn"],["à petits prix","giá rẻ"],["à emporter","mang đi (take away)"],["se servir","tự lấy, tự phục vụ"],["le gaspillage","sự lãng phí"],["pouvoir → je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent","có thể"]]},

{id:"r-grenoble",b:"b6",topic:"Thành phố & đi lại",kind:"Trang web",title:"Des artistes à Grenoble !",
 src:"Édito A1, A : Des artistes à Grenoble ! (grenoble-tourisme.com)",
 gist:"Văn phòng du lịch Grenoble giới thiệu Street Art Fest: nghệ sĩ vẽ tranh tường khắp thành phố, người dân và du khách đứng xem, có tour hướng dẫn.",
 fr:[["","À Grenoble, au mois de juin, il y a le « Street Art Fest Grenoble-Alpes ». C'est un festival avec des artistes nationaux et internationaux, Snek par exemple. C'est un artiste, il est grenoblois."],["","Dans les quartiers de la ville, au centre-ville et en banlieue, les artistes font des fresques sur les bâtiments. Ils travaillent dans les rues, sur les boulevards et les avenues. Ils utilisent des techniques différentes."],["","Les habitants et les touristes regardent les artistes créer. Le festival propose un programme riche pour découvrir des artistes et leurs pratiques. C'est une expérience unique."],["","L'Office de Tourisme organise des visites guidées. C'est une visite d'1 heure (6 €) ou d'1 heure 30 (9 €)."]],
 vi:`Ở Grenoble, vào tháng 6, có lễ hội «Street Art Fest Grenoble-Alpes». Đó là lễ hội với các nghệ sĩ trong nước và quốc tế, ví dụ như Snek. Anh ấy là nghệ sĩ người Grenoble.
Trong các khu phố của thành phố, ở trung tâm và ở ngoại ô, các nghệ sĩ vẽ tranh tường lên các tòa nhà. Họ làm việc trên phố, trên các đại lộ. Họ dùng nhiều kỹ thuật khác nhau.
Người dân và du khách xem các nghệ sĩ sáng tác. Lễ hội có chương trình phong phú để khám phá các nghệ sĩ và cách họ làm việc. Đó là một trải nghiệm độc nhất.
Văn phòng du lịch tổ chức các tour có hướng dẫn viên: tour 1 tiếng (6 €) hoặc 1 tiếng rưỡi (9 €).`,viRef:1,
 qa:[["L'Office de tourisme présente quel événement ?","L'Office de tourisme présente Street Art Fest Grenoble-Alpes."],["Où et quand se passe l'événement ?","L'événement se passe à Grenoble au mois de juin."],["a. Tous les artistes sont français.","Faux : nationaux et internationaux"],["b. Les artistes travaillent et les gens regardent.","Vrai"],["c. Il y a des visites guidées des fresques.","Vrai"],["Associez","Ils habitent dans la ville → les habitants · Ils visitent la ville → les touristes · Ce n'est pas le centre-ville → la banlieue"]],
 vocab:[["l'office de tourisme (m)","văn phòng du lịch"],["l'événement (m)","sự kiện"],["se passer","diễn ra"],["au mois de + tháng","vào tháng…"],["national / international","trong nước / quốc tế (số nhiều: -aux)"],["grenoblois(e)","người Grenoble"],["le centre-ville","trung tâm thành phố"],["la banlieue","ngoại ô"],["une fresque","tranh tường"],["un bâtiment","tòa nhà"],["le boulevard / l'avenue (f)","đại lộ"],["créer","sáng tác, tạo ra"],["découvrir","khám phá"],["une visite guidée","tour có hướng dẫn"],["unique","độc nhất"]]},

{id:"r-toulouse",b:"b6",topic:"Thành phố & đi lại",kind:"Transcription",title:"Bienvenue à Toulouse !",
 src:"Édito A1, page 61, B : Bienvenue à Toulouse ! (piste 58)",
 gist:"Éva sắp làm việc ở tòa thị chính Toulouse nên hỏi William về các khu phố. William mở bản đồ trên điện thoại giới thiệu khu Capitole.",
 fr:[["Éva","William, dans quel quartier de Toulouse tu habites ?"],["William","Dans le quartier du Capitole, c'est le quartier historique de la ville. Pourquoi ?"],["Éva","En septembre, je commence mon travail à la mairie de Toulouse, place du Capitole !"],["William","Ah, mais c'est super !"],["Éva","Oui, mais c'est difficile de choisir un quartier à Toulouse. Il y a beaucoup de quartiers sympas."],["William","C'est vrai !"],["Éva","Ton quartier est bien ?"],["William","Ah oui ! Il est agréable et dynamique, mais j'aime bien le quartier Saint-Cyprien aussi."],["Éva","Tu as un plan de Toulouse ?"],["William","Oui, bien sûr. On regarde sur mon portable ?"],["Éva","Ok !"],["William","Alors… Voilà mon quartier. Là, c'est la place du Capitole. Sur la place, il y a des cafés, des restaurants et ici, c'est la mairie ! Et moi, j'habite là, rue des Jacobins."],["Éva","Ah oui, et il y a une église près de chez toi ! Une église magnifique."],["William","Oui ! Et beaucoup de touristes !"],["Éva","Et il y a des commerces ?"],["William","Oui ! Des commerces, la poste, une école mais ma rue est agréable, elle est calme ! Et dans mon quartier il y a aussi le quai de la Daurade. Les gens adorent pique-niquer sur le quai !"],["Éva","C'est sympa ! Et le quartier Saint-Cyprien ?"],["William","C'est un quartier tranquille. Un ami habite ici, près de la banque et du commissariat. Il aime beaucoup le quartier ! Et moi aussi !"],["Éva","Et qu'est-ce qu'il y a à voir à Toulouse ?"],["William","Oh là là, beaucoup de choses : le jardin japonais. Il n'est pas loin du centre, il est à 20 minutes de marche. La place de la Trinité et sa fontaine, la Cité de l'espace…"],["Éva","Oui, beaucoup de choses. Merci pour la visite, William !"]],
 vi:`Éva: William, cậu sống ở khu nào của Toulouse?
William: Ở khu Capitole, khu phố lịch sử của thành phố. Sao thế?
Éva: Tháng 9 này mình bắt đầu làm việc ở tòa thị chính Toulouse, quảng trường Capitole!
William: À, tuyệt quá!
Éva: Ừ, nhưng chọn khu ở Toulouse khó lắm. Có nhiều khu dễ chịu quá.
William: Đúng thật!
Éva: Khu của cậu ổn không?
William: Ổn chứ! Nó dễ chịu và sôi động, nhưng mình cũng khá thích khu Saint-Cyprien.
Éva: Cậu có bản đồ Toulouse không?
William: Có chứ. Mình xem trên điện thoại nhé?
Éva: Ok!
William: Rồi… Đây là khu của mình. Chỗ này là quảng trường Capitole. Trên quảng trường có quán cà phê, nhà hàng, và đây là tòa thị chính! Còn mình sống ở đây, phố Jacobins.
Éva: À, có một nhà thờ gần nhà cậu! Nhà thờ đẹp tuyệt.
William: Ừ! Và nhiều khách du lịch lắm!
Éva: Thế có cửa hàng không?
William: Có! Cửa hàng, bưu điện, trường học, nhưng phố mình dễ chịu, yên tĩnh! Trong khu mình còn có bến Daurade. Mọi người rất thích đi picnic trên bến!
Éva: Hay ghê! Còn khu Saint-Cyprien?
William: Đó là khu yên bình. Một người bạn mình sống ở đây, gần ngân hàng và đồn cảnh sát. Cậu ấy rất thích khu này! Mình cũng vậy!
Éva: Thế ở Toulouse có gì để xem?
William: Ôi, nhiều thứ lắm: vườn Nhật Bản. Nó không xa trung tâm, đi bộ 20 phút. Quảng trường Trinité và đài phun nước, Cité de l'espace…
Éva: Ừ, nhiều thứ thật. Cảm ơn cậu đã dẫn mình tham quan, William!`,viRef:1,
 qa:[["William et Éva parlent des quartiers de Toulouse.","Vrai"],["Pourquoi Éva demande des informations sur Toulouse ?","Parce qu'en septembre, Éva commence son travail à la mairie de Toulouse."],["Pourquoi William aime son quartier ?","Parce que son quartier est agréable et dynamique."],["Comment est la rue de William ?","Sa rue est agréable et calme."],["Au fait !","On appelle Toulouse « la ville rose » : les bâtiments sont en briques."],["Pour présenter une ville / un quartier","Voilà mon quartier. · Là / Ici, c'est la place… · Il y a des commerces près de chez moi. · Le jardin n'est pas loin du centre… ≠ Il est loin du centre."]],
 vocab:[["dans quel quartier ?","ở khu nào?"],["historique","lịch sử"],["la mairie","tòa thị chính"],["la place","quảng trường"],["choisir","chọn"],["agréable","dễ chịu"],["dynamique","sôi động"],["calme / tranquille","yên tĩnh / yên bình"],["un plan","bản đồ"],["le portable","điện thoại di động"],["Voilà…","Đây là…"],["une église","nhà thờ"],["près de chez toi","gần nhà bạn"],["la poste","bưu điện"],["le quai","bến, kè sông"],["pique-niquer","đi picnic"],["la banque","ngân hàng"],["le commissariat","đồn cảnh sát"],["Qu'est-ce qu'il y a à voir ?","Có gì để xem?"],["loin de ≠ près de","xa ≠ gần"],["à 20 minutes de marche","cách 20 phút đi bộ"],["la fontaine","đài phun nước"],["en briques","bằng gạch"]]},

{id:"r-lyon",b:"b6",topic:"Thành phố & đi lại",kind:"Transcription",title:"Vous habitez à Lyon ?",
 src:"Édito A1, page 62, C : Vous habitez à Lyon ? (piste 59)",
 gist:"Một nhà báo khảo sát về Lyon và người dân. Chloé (giáo viên) và Raphaël kể những nơi hay đến và những nơi không bao giờ đến.",
 fr:[["Journaliste","Bonjour, vous habitez à Lyon ?"],["Chloé","Oui."],["Raphaël","Oui."],["Journaliste","Je suis journaliste et je fais une enquête sur la ville de Lyon et ses habitants. Vous êtes d'accord pour répondre à mes questions ?"],["Chloé","Oui, pourquoi pas."],["Raphaël","D'accord."],["Journaliste","Merci ! Comment vous vous appelez ?"],["Chloé","Je m'appelle Chloé."],["Raphaël","Moi, c'est Raphaël."],["Journaliste","Ok. Alors Chloé, Raphaël, dans quels lieux vous aimez aller à Lyon ?"],["Chloé","Moi, je vais souvent dans les jardins et les parcs de la ville. J'adore la nature. Et le dimanche, je marche toujours près du fleuve. Je traverse le pont et je suis dans le quartier Saint-Jean. C'est un quartier très sympa ! Et je vais aussi souvent au musée des Confluences avec mes élèves. Je suis professeure. Et je vais à la bibliothèque avec mes enfants."],["Raphaël","Moi, je vais souvent à la gare. Je voyage beaucoup pour mon travail. Je vais aussi souvent au centre-ville. C'est loin de chez moi, mais je prends le bus et voilà !"],["Chloé","Oui, beaucoup de personnes prennent le bus pour aller au centre-ville. C'est pratique."],["Journaliste","Et dans quel lieu vous n'allez jamais ?"],["Chloé","Moi, je ne vais jamais… euh… rue de la République ! Il y a beaucoup de magasins et je n'aime pas le shopping !"],["Raphaël","Je ne vais jamais au théâtre, je n'aime pas ça. Mais l'été, je vais toujours au Festival Les Nuits de Fourvière. J'aime beaucoup la musique."]],
 vi:`Nhà báo: Xin chào, anh chị sống ở Lyon à?
Chloé: Vâng.
Raphaël: Vâng.
Nhà báo: Tôi là nhà báo và tôi đang làm khảo sát về thành phố Lyon và người dân ở đây. Anh chị có đồng ý trả lời câu hỏi của tôi không?
Chloé: Vâng, sao lại không.
Raphaël: Đồng ý.
Nhà báo: Cảm ơn! Anh chị tên là gì?
Chloé: Tôi tên Chloé.
Raphaël: Còn tôi là Raphaël.
Nhà báo: Ok. Vậy Chloé, Raphaël, ở Lyon anh chị thích đến những nơi nào?
Chloé: Tôi hay đến các khu vườn và công viên của thành phố. Tôi mê thiên nhiên. Chủ nhật, tôi luôn đi bộ gần sông. Tôi đi qua cầu là đến khu Saint-Jean. Khu đó dễ chịu lắm! Tôi cũng hay đến bảo tàng Confluences với học sinh. Tôi là giáo viên. Và tôi đi thư viện với các con.
Raphaël: Tôi hay ra ga. Tôi đi lại nhiều vì công việc. Tôi cũng hay vào trung tâm. Xa nhà tôi, nhưng tôi đi xe buýt là xong!
Chloé: Đúng, nhiều người đi xe buýt vào trung tâm. Tiện lắm.
Nhà báo: Thế có nơi nào anh chị không bao giờ đến?
Chloé: Tôi thì không bao giờ đến… ờ… phố République! Nhiều cửa hàng quá mà tôi không thích mua sắm!
Raphaël: Tôi không bao giờ đi nhà hát, tôi không thích. Nhưng mùa hè, tôi luôn đi Festival Les Nuits de Fourvière. Tôi rất thích âm nhạc.`,viRef:1,
 qa:[["La journaliste enquête sur quel sujet ?","Elle fait une enquête sur la ville de Lyon et ses habitants."],["a. Chloé n'aime pas aller dans le quartier Saint-Jean.","Faux : c'est un quartier très sympa !"],["b. Chloé n'aime pas aller dans les magasins.","Vrai"],["c. Raphaël aime aller au théâtre.","Faux"],["Pourquoi Chloé va souvent au musée des Confluences ?","Parce qu'elle est professeure (avec ses élèves)."],["Lieux culturels","le musée, le théâtre"]],
 vocab:[["faire une enquête","làm khảo sát"],["les habitants (m)","người dân"],["être d'accord pour + V-inf","đồng ý làm gì"],["pourquoi pas","sao lại không"],["dans quels lieux ?","ở những nơi nào?"],["souvent / toujours","thường / luôn luôn"],["ne … jamais","không bao giờ"],["la nature","thiên nhiên"],["le fleuve","sông lớn"],["traverser le pont","đi qua cầu"],["le musée","bảo tàng"],["un élève","học sinh"],["la bibliothèque","thư viện"],["la gare","nhà ga"],["voyager","đi lại, du lịch"],["les magasins (m)","cửa hàng"],["le théâtre","nhà hát"],["l'été","mùa hè"]],
 note:"Ảnh chụp dừng ở câu «J'aime beaucoup la musique.» Nếu transcription còn tiếp thì chụp thêm cho mình nhé."},

{id:"r-luxembourg",b:"b6",topic:"Thành phố & đi lại",kind:"Bài báo",title:"Au Luxembourg, les transports en commun sont gratuits !",
 src:"Édito A1, E : Prenez le bus, le tram ou le train !",
 gist:"Ở Luxembourg, tàu điện, xe buýt và tàu hỏa miễn phí cho cả người dân và du khách: tốt cho môi trường và tiết kiệm tiền.",
 fr:[["","Les tramways, les bus et les trains sont maintenant gratuits au Luxembourg pour les habitants et pour les touristes."],["","C'est une mesure écologique : il y a beaucoup de voitures et de pollution dans le pays. C'est aussi une mesure sociale : 40 % des Luxembourgeois utilisent les transports en commun."],["","Allez travailler, faites vos courses ou visitez la ville… Se déplacer au Luxembourg, c'est simple avec les transports en commun : montez dans le bus ou dans le tram et n'achetez pas de ticket, n'achetez pas de carte de transport ! Économisez de l'argent ! « C'est fantastique ! On économise 25 euros par mois ! », dit une Luxembourgeoise."],["","C'est une bonne nouvelle pour vous, amis touristes ! Vous prenez les transports en commun pour visiter le pays ou la ville. Par exemple, pour aller du centre-ville au musée d'Art moderne en tram, prenez la ligne T1, descendez à l'arrêt « Philharmonie », c'est rapide ! Marchez 5 minutes et vous êtes au musée !"]],
 vi:`Tàu điện, xe buýt và tàu hỏa giờ đã miễn phí ở Luxembourg cho người dân và cho du khách.
Đây là một biện pháp vì môi trường: trong nước có nhiều ô tô và ô nhiễm. Đây cũng là một biện pháp xã hội: 40% người Luxembourg đi phương tiện công cộng.
Đi làm, đi chợ hay tham quan thành phố… Đi lại ở Luxembourg thật đơn giản với phương tiện công cộng: lên xe buýt hoặc tàu điện, không cần mua vé, không cần mua thẻ đi lại! Tiết kiệm tiền! «Tuyệt vời! Mỗi tháng tiết kiệm được 25 euro!», một người Luxembourg nói.
Đây là tin vui cho các bạn du khách! Các bạn đi phương tiện công cộng để tham quan đất nước hay thành phố. Ví dụ, để đi từ trung tâm đến bảo tàng Nghệ thuật hiện đại bằng tàu điện, đi tuyến T1, xuống ở trạm «Philharmonie», nhanh lắm! Đi bộ 5 phút là đến bảo tàng!`,viRef:1,
 qa:[["Qu'est-ce que c'est ?","Un article de journal."],["De quel pays on parle ?","du Luxembourg"],["Pour qui les transports en commun sont gratuits ?","les habitants et les touristes"],["Pourquoi ? (2 réponses)","a. Les gens utilisent souvent leur voiture et il y a beaucoup de pollution. · c. Pour 40 % des utilisateurs, ce sont des économies importantes."],["C'est possible de faire quelles activités ?","aller travailler, faire ses courses ou visiter la ville"],["Trois transports en commun","les tramways, les bus, les trains"],["Pour se déplacer en transports en commun","Pour aller du… à/au… · Prenez la ligne T1. · Descendez à l'arrêt…"]],
 vocab:[["les transports en commun","phương tiện công cộng"],["gratuit(e)","miễn phí"],["le tramway / le tram","tàu điện"],["une mesure écologique / sociale","biện pháp vì môi trường / xã hội"],["la pollution","ô nhiễm"],["se déplacer","đi lại"],["monter dans ≠ descendre","lên xe ≠ xuống xe"],["un ticket","vé"],["une carte de transport","thẻ đi lại"],["économiser de l'argent","tiết kiệm tiền"],["par mois","mỗi tháng"],["une bonne nouvelle","tin vui"],["la ligne","tuyến"],["l'arrêt (m)","trạm dừng"],["prendre → je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent","đi (phương tiện), lấy"]]},

{id:"r-velo",b:"b6",topic:"Thành phố & đi lại",kind:"Bài báo",title:"En métro ou à vélo ?",
 src:"Édito A1, G : En métro ou à vélo ? (Mixez les moyens de transport !)",
 gist:"Ô tô đắt và không sạch. Bài gợi ý chọn phương tiện theo quãng đường: đi bộ, xe trượt, xe đạp, phương tiện công cộng, đi chung xe.",
 fr:[["","Les Français utilisent leur voiture parce que c'est pratique. Mais la voiture coûte 5 000 €/an au minimum et elle n'est pas écologique. Comment se déplacer sans polluer et sans payer cher ?"],["","Pour faire 1 km, marchez ! Pour faire 2 km, utilisez la trottinette et pour faire entre 2 et 10 km, prenez votre vélo."],["","Pour aller plus loin, sans voiture, prenez le métro, le bus ou le tram !"],["","Et pour faire 30 km et plus, la solution, c'est le covoiturage ! Voyagez avec d'autres personnes !"],["","Bien sûr, c'est possible de mixer les moyens de transport. Allez à vélo jusqu'à une station de métro, et après, prenez le bus ou la voiture !"]],
 vi:`Người Pháp dùng ô tô vì tiện. Nhưng ô tô tốn tối thiểu 5.000 €/năm và không tốt cho môi trường. Làm sao đi lại mà không gây ô nhiễm và không tốn nhiều tiền?
Đi 1 km thì đi bộ! Đi 2 km thì dùng xe trượt, còn từ 2 đến 10 km thì đi xe đạp.
Đi xa hơn mà không có ô tô thì đi tàu điện ngầm, xe buýt hoặc tàu điện!
Còn từ 30 km trở lên, giải pháp là đi chung xe! Đi cùng những người khác!
Tất nhiên, có thể kết hợp các phương tiện. Đi xe đạp đến ga tàu điện ngầm, rồi sau đó đi xe buýt hoặc ô tô!`,viRef:1,
 qa:[["a. L'image présente les moyens de transport pour les trajets courts.","Vrai"],["b. Le texte propose des solutions économiques et écologiques pour se déplacer.","Vrai"],["Complétez le tableau","1 km : marcher · 2 km : la trottinette · 2-10 km : le vélo · > 30 km : le covoiturage"],["Et vous ?","Pour 20 km, je prends mon scooter."]],
 vocab:[["les moyens de transport","phương tiện đi lại"],["un trajet court / long","quãng đường ngắn / dài"],["coûter","có giá, tốn"],["au minimum","tối thiểu"],["polluer","gây ô nhiễm"],["sans payer cher","mà không tốn nhiều tiền"],["marcher","đi bộ"],["la trottinette","xe trượt scooter"],["le vélo (électrique)","xe đạp (điện)"],["le métro","tàu điện ngầm"],["plus loin","xa hơn"],["le covoiturage","đi chung xe"],["mixer","kết hợp"],["jusqu'à","đến tận"],["une station de métro","ga tàu điện ngầm"],["le mausolée de Hô Chi Minh","lăng Hồ Chí Minh"],["le vieux quartier de Hanoï","phố cổ Hà Nội"],["le lac de l'Ouest","Hồ Tây"]],
 note:"Nhiệm vụ mở rộng của Pepe: lập list những nơi em thích ở Hà Nội bằng tiếng Pháp (3 từ cuối trong cột từ vựng)."},

{id:"r-malle",b:"b7",topic:"Quần áo & đồ vật",kind:"Hội thoại",title:"Un styliste personnel (La Malle française)",
 src:"Édito A1, page 75, B : Un styliste personnel",
 gist:"F khoe hộp quần áo do stylist chọn qua dịch vụ mua sắm online. Hai bạn so size quần áo và giày.",
 fr:[["Zoé","Oh, mais qu'est-ce que c'est, Flore ?"],["Flore","C'est ma box de vêtements !"],["Zoé","Pardon ?"],["Flore","Ma box de « La Malle française » !"],["Zoé","Mais, qu'est-ce que c'est ?"],["Flore","C'est un service de shopping en ligne avec un styliste !"],["Zoé","Et comment ça marche ?"],["Flore","Sur le site, tu choisis ta taille, tes styles préférés, et tu parles 10 minutes au téléphone avec un styliste."],["Zoé","Mais qui choisit les articles ?"],["Flore","Ben… Le ou la styliste ! Tu aimes, tu achètes, tu n'aimes pas, tu n'achètes pas !"],["Zoé","Intéressant !"],["Flore","Regarde dans ma box, il y a une robe longue, une veste courte en jean, des bottes et un chapeau. Et il y a aussi un jean avec un gilet court en laine et un manteau long."],["Zoé","Le manteau gris ?"],["Flore","Oui, j'adore le manteau, mais je n'aime pas le pull, il ne me plaît pas."],["Zoé","Tu fais quelle taille ?"],["Flore","Je fais du 38, pourquoi ?"],["Zoé","Parce qu'il me plaît le pull et je fais aussi du 38."],["Flore","Et tu aimes les chaussures grises ? Je déteste la couleur. Quelle horreur !"],["Zoé","Ah oui ? Moi je trouve ça joli, et le gris, c'est à la mode !"],["Flore","Tu chausses du combien ?"],["Zoé","Je chausse du 39."],["Flore","Ah, moi je fais du 38. Mais mets le pull pour voir !"],["Zoé","Voilà."],["Flore","Il te va bien !"]],
 qa:[["a. « La Malle française », c'est un service de shopping en ligne.","Vrai"],["b. Leurs stylistes choisissent les articles pour les clientes.","Vrai"],["Est-ce que Flore aime tous les articles de sa box ?","Non, elle n'aime pas tous les articles (le pull, les chaussures grises)."],["Pour demander / dire la taille et la pointure","Tu chausses du combien ? / Quelle est ta pointure ? – Je chausse / Je fais du 39. · Vous faites quelle taille ? – Je fais du 38."],["Pour donner une appréciation","C'est à la mode. ≠ Ce n'est pas à la mode. · Il me plaît. ≠ Il ne me plaît pas. · Je trouve ça joli. ≠ Je déteste (la couleur, la forme). / Quelle horreur ! · Il te va bien."]],
 vi:`Z: Ầu, nhưng mà cái gì đây, F?
F: Đây là hộp quần áo của tôi
Z: Hả?
F: Hộp của La Malle française
Z: Nhưng mà, đây là cái gì?
F: Nó là một dịch vụ mua sắm online cùng với nhà stylist
Z: Và nó hoạt động như thế nào?
F: Trên trang, bạn chọn size, phong cách bạn thích, và bạn nói chuyện 10' qua điện thoại cùng với stylist
Z: Nhưng mà ai chọn đồ?
F: Ờmmm, là stylist. Bạn thích, bạn mua; bạn không thích, bạn không mua
Z: Thú vị
F: Xem trong hộp của tôi, có một cái váy dài, một áo vest ngắn vải bò, một đôi bốt với một cái mũ. Và nó cũng có một quần bò cùng với áo gile bằng vải lanh và áo măng tô dài
Z: Áo măng tô xám?
F: Đúm, tôi thích măng tô, nhưng không thích áo len, tôi không thích nó
Z: Size của bạn là gì?
F: Mình cỡ 38, why?
Z: Bởi vì tôi thích áo len và tôi cũng size 38
F: Và bạn thích giày xám khum? Tôi ghét màu này. Kinh khủng
Z: Ah thật? Tôi thấy nó đẹp, với màu xám, thật thời trang
F: Bạn đi giày cỡ bao nhiêu?
Z: Tôi cỡ 39
F: Àhh, của tui là 38. Nhưng bạn thử mặc cái áo len này đi
Z: Xong
F: Đẹp lắm`,
 vocab:[["une robe longue","váy dài"],["une veste courte en jean","áo vest ngắn vải bò"],["des bottes (f)","bốt"],["un chapeau","mũ"],["un jean","quần bò"],["un gilet court en laine","áo gile ngắn bằng len"],["un manteau gris","áo măng tô xám"],["un pull","áo len"],["Quelle est ta taille ?","Bạn mặc size nào?"],["Tu fais quelle pointure ?","Bạn đi giày cỡ nào?"],["essayer","thử (đồ)"],["ça marche comment ?","nó hoạt động thế nào?"],["il me plaît ≠ il ne me plaît pas","tôi thích ≠ tôi không thích (nó)"],["Quelle horreur !","Kinh khủng!"],["c'est à la mode","hợp mốt"],["Il te va bien !","Nó hợp với bạn!"]],
 note:"Trong sách là gilet court en laine (len), không phải lin (vải lanh)."},

{id:"r-vinted",b:"b7",topic:"Quần áo & đồ vật",kind:"Blog",title:"La mode est à nous ! (Vinted)",
 src:"Édito A1, A : La mode est à nous ! (blog Olivia, la mode et moi)",
 gist:"Olivia và anh trai mua bán quần áo cũ trên Vinted: rẻ, dễ, mặc vài tháng rồi đổi.",
 fr:[["","Aujourd'hui, je parle de… Vinted"],["","Qu'est-ce que c'est ? C'est une application pour acheter ou vendre des vêtements et des accessoires d'occasion. Génial, non ?"],["","Moi, j'achète beaucoup de vêtements sur Vinted : des jeans, des jupes, des robes, des tee-shirts ! C'est facile et ce n'est pas cher ! Par exemple, le prix de ma robe noire et de ma jupe bleue : 5 €. Elles sont simples, mais elles sont élégantes ! Le prix de mon pantalon blanc, 7 € et ma veste en cuir… 50 € ! C'est bon marché !"],["","Mon frère achète aussi ses vêtements sur Vinted : des chemises, des shorts, des pulls, des costumes et des cravates. Il adore la mode et les styles différents. Un jour, il porte un jean bleu ou un jean noir avec un tee-shirt en coton et des baskets. Un jour, il met un costume élégant."],["","Avec mon frère, nous aimons acheter sur Vinted, mais nous vendons aussi beaucoup. Nous mettons nos vêtements 5 ou 6 mois et après on change !"],["","Donc, avec l'application, on achète et on ne vend pas cher…"],["","Au fait ! Sur Vinted, il y a aussi des accessoires : des chaussures, des ceintures, des lunettes de soleil, des sacs à main et des bijoux !"]],
 vi:`Hôm nay, tôi nói về Vinted. What is this? Đây là một ứng dụng để mua hoặc bán quần áo và phụ kiện cũ. Tuyệt vời nhỉ?
Với tôi, tôi mua nhiều quần áo trên Vinted: quần bò, chân váy, váy, áo phông! Nó rất dễ và không đắt. Ví dụ, giá cái váy đen và chân váy xanh dương của tôi: 5 euro. Nó đơn giản, nhưng nó thanh lịch! Giá của cái quần màu trắng của tôi, 7 euro và áo vét bằng da 50 euro! Rẻ!
Anh tôi cũng mua quần áo trên Vinted: áo sơ mi, quần đùi, áo len, bộ com lê với cà vạt. Anh thích thời trang với phong cách khác biệt. Một ngày, anh ấy mặc một cái quần bò màu xanh dương hoặc quần bò màu đen cùng với một cái áo phông bằng coton với giày thể thao. Một ngày, anh mặc bộ com lê thanh lịch.
Cùng với anh trai tôi, chúng tôi thích mua trên Vinted, nhưng chúng tôi cũng bán rất nhiều. Chúng tôi mặc quần áo 5 hoặc 6 tháng và sau đó thay đổi. Vì vậy, cùng với ứng dụng, chúng tôi mua và không mua đắt…
Trên Vinted, nó cũng có phụ kiện: giày, thắt lưng, kính râm, túi xách và đồ trang sức.`,
 qa:[["De quelle application parle Olivia ?","Vinted"],["a. On trouve des vêtements et des accessoires d'occasion.","Vrai"],["b. On achète mais on ne vend pas.","Faux : nous vendons aussi beaucoup."],["c. On ne trouve pas de vêtements pour homme.","Faux : son frère achète des chemises, des costumes…"],["Pourquoi Olivia et son frère utilisent beaucoup l'application ?","Parce que c'est facile et ce n'est pas cher."],["Les vêtements","des jeans, des jupes, des robes, des tee-shirts, des chemises, des shorts, des pulls, des costumes, des cravates"],["Les couleurs","noire, bleue, blanc"],["Les matières","en cuir, en coton"],["Les accessoires","des chaussures, des ceintures, des lunettes de soleil, des sacs à main, des bijoux"],["Pour commenter un prix","C'est cher. ≠ Ce n'est pas cher. · C'est bon marché !"],["Et vous ?","Oui, j'achète des vêtements sur Shopee. C'est bon marché."]],
 vocab:[["d'occasion","cũ, đã qua sử dụng (N + d'occasion)"],["vendre → je vends, tu vends, il vend, nous vendons, vous vendez, ils vendent","bán"],["mettre → je mets, tu mets, il met, nous mettons, vous mettez, ils mettent","mặc, đặt"],["porter","mặc, mang"],["génial","tuyệt"],["un pantalon","quần dài"],["la mode","thời trang"],["une jupe","chân váy"],["une chemise","áo sơ mi"],["une cravate","cà vạt"],["un costume","bộ com lê"],["une veste en cuir","áo vét da"],["des baskets (f)","giày thể thao"],["une ceinture","thắt lưng"],["des lunettes de soleil","kính râm"],["un sac à main","túi xách"],["un bijou / des bijoux","đồ trang sức"],["bon marché","rẻ"],["ça marche","nó hoạt động (không phải đi bộ)"],["ça te plaît ? (plaire)","bạn có thích không?"]]},

{id:"r-cagnotte",b:"b7",topic:"Quần áo & đồ vật",kind:"Trang web",title:"Vous participez ? (La cagnotte de Valentin)",
 src:"Édito A1, E : Vous participez ? (leetchi.com)",
 gist:"Coline mở quỹ góp tiền trên Leetchi để mua quà sinh nhật 30 tuổi cho Valentin và liệt kê ý tưởng quà công nghệ.",
 fr:[["","Bienvenue sur la cagnotte « Anniversaire de Valentin »"],["","C'est bientôt l'anniversaire de Valentin ! Il va avoir 30 ans. Vous êtes d'accord pour acheter un cadeau ensemble ? Si oui, participez !"],["","Il adore le tennis et les objets high-tech, alors, voilà mes idées pour le cadeau :"],["•","un grand sac de sport ou un sac à dos pour son ordinateur portable ;"],["•","une jolie tenue pour le tennis ;"],["•","une petite enceinte Bluetooth pour écouter de la musique ;"],["•","une montre connectée ;"],["•","des écouteurs sans fil ;"],["•","une tablette ;"],["•","une batterie externe pour son smartphone."],["","J'aime beaucoup la montre connectée ! Et il y a des montres bleues, sa couleur préférée. C'est très utile, ça sert à téléphoner, à se repérer avec le GPS, à se connecter à Internet."],["","Ou vous préférez un autre cadeau ? J'attends vos réponses ou vos idées ! Merci ! Coline"]],
 vi:`Coline: Sắp tới sinh nhật của Valentin! Anh ấy sắp 30 tuổi. Các bạn có đồng ý góp tiền mua quà? Nếu có, hãy tham gia. Anh ấy thích tennis và những đồ công nghệ, vì vậy, đây là ý tưởng mua quà của tôi:
· 1 túi thể thao lớn hoặc balo để vừa laptop của anh ấy
· 1 bộ đồ chơi tennis đẹp
· 1 loa bluetooth để nghe nhạc
· 1 đồng hồ thông minh
· tai nghe không dây
· 1 máy tính bảng
· 1 sạc dự phòng cho điện thoại anh ấy
Tôi cực thích đồng hồ thông minh! Và đó là đồng hồ màu xanh, màu yêu thích của tôi. Nó cực kì hữu ích: xác định phương hướng cùng với GPS, kết nối mạng. Hay mọi người có thích quà khác không? Tôi chờ phản hồi với ý tưởng của bạn! Cảm ơn!`,
 qa:[["Pour quel événement il y a une cagnotte en ligne ?","l'anniversaire de Valentin (30 ans)"],["La cagnotte, c'est pour acheter un cadeau à Valentin pour ses 30 ans.","Vrai"],["Qu'est-ce que Valentin aime ?","Valentin aime le tennis et les objets high-tech."],["Coline…","a. propose des idées de cadeaux."],["À quoi sert une montre connectée ?","Ça sert à téléphoner, à se repérer avec le GPS, à se connecter à Internet."],["Objets utilisés avec un smartphone","une enceinte Bluetooth, une montre connectée, des écouteurs sans fil, une batterie externe"]],
 vocab:[["une cagnotte","quỹ góp tiền"],["bientôt","sắp"],["il va avoir 30 ans","anh ấy sắp 30 tuổi"],["Si oui, participez !","Nếu đồng ý thì tham gia nhé!"],["un sac de sport","túi thể thao"],["un sac à dos","balo"],["un ordinateur portable","laptop"],["une tenue","bộ đồ"],["une enceinte","loa"],["une montre connectée","đồng hồ thông minh"],["des écouteurs sans fil","tai nghe không dây"],["une tablette","máy tính bảng"],["une batterie externe","sạc dự phòng"],["sa couleur préférée","màu yêu thích của anh ấy"],["utile","hữu ích"],["servir à + V-inf","dùng để làm gì"],["se repérer","xác định phương hướng"],["se connecter à Internet","kết nối mạng"],["attendre","chờ"],["un cadeau","món quà"]],
 note:"«sa couleur préférée» là màu yêu thích của Valentin (sa = của anh ấy), không phải của Coline. Viết đúng: le tennis, les objets."},

{id:"r-cadeau",b:"b7",topic:"Quần áo & đồ vật",kind:"Tin nhắn",title:"Quel cadeau pour Valentin ?",
 src:"Édito A1, page 81, F : Quel cadeau pour Valentin ?",
 gist:"Inès, Pablo và Marie để lại lời nhắn trả lời Coline: cả nhóm thích đồng hồ thông minh, Marie gợi ý thêm máy scan cầm tay.",
 fr:[["Inès","Salut ! Pour le sac et la tenue… non… mais la montre connectée, c'est une bonne idée ! C'est un beau cadeau pour les 30 ans de Valentin. Ciao !"],["Pablo","Salut les amis ! Je suis d'accord avec Inès ! La montre connectée, il va adorer, c'est un objet moderne et utile ! Je participe aussi ! Merci Coline !"],["Marie","La montre connectée, c'est l'objet idéal pour son anniversaire ! J'aime bien aussi la tablette, mais j'ai une autre idée ! C'est super pour un professeur, non ?"],["Pablo","Qu'est-ce que c'est ? À quoi ça sert ?"],["Marie","C'est un scanner portable ! C'est pour numériser des documents ! C'est rapide et pratique !"],["Coline","Merci pour vos réponses ! Et merci pour ton idée Marie, mais… la montre connectée, c'est le cadeau parfait pour Valentin !"]],
 vi:`Inès: Chào! Túi và bộ đồ… không… nhưng đồng hồ thông minh, đây là ý tưởng thật tuyệt vời! Nó là một món quà đẹp dành cho tuổi 30 của Valentin. Bai!
P: Chào các bạn! Tôi đồng ý với Inès! Đồng hồ thông minh, anh ấy sẽ thích, nó là món đồ hiện đại và hữu ích! Tôi cũng tham gia! Cảm ơn Coline!
Marie: Đồng hồ thông minh là một ý tưởng hay cho sinh nhật anh ấy! Tôi cũng khá thích máy tính bảng, nhưng tôi có một ý tưởng khác. Thật là tuyệt vời cho một giáo viên, đúng không?
P: Đoán xem? Nó được dùng để làm gì?
Marie: Nó là một máy scan cầm tay! Nó dùng để số hoá tài liệu! Thật nhanh và thực tế!
Coline: Cảm ơn phản hồi của mọi người! Và cảm ơn ý tưởng của Marie, nhưng… đồng hồ thông minh, nó là món quà hoàn hảo cho Valentin.`,
 qa:[["a. Inès, Pablo et Marie donnent leur avis pour le cadeau de Valentin.","Vrai"],["b. Ils n'aiment pas l'idée de la montre connectée.","Faux"],["Pourquoi Marie propose un scanner portable ?","C'est rapide et pratique."],["À quoi sert un scanner portable ?","C'est pour numériser des documents."],["Quel cadeau ils vont choisir ?","la montre connectée"],["Pour demander / dire l'utilité d'un produit","Ça sert à quoi ? / À quoi ça sert ? – Il / Elle / Ça sert à téléphoner. – C'est pour téléphoner. – Il / Elle / C'est très utile."]],
 vocab:[["donner son avis","cho ý kiến"],["être d'accord avec","đồng ý với"],["moderne","hiện đại"],["idéal(e)","lý tưởng"],["une autre idée","một ý khác"],["À quoi ça sert ?","Cái đó dùng để làm gì?"],["un scanner portable","máy scan cầm tay"],["numériser des documents","số hóa tài liệu"],["rapide et pratique","nhanh và tiện"],["parfait(e)","hoàn hảo"]]},

{id:"r-perso",b:"b7",topic:"Quần áo & đồ vật",kind:"Bài đọc",title:"Personnalisez vos objets !",
 src:"Édito A1, G : Personnalisez vos objets !",
 gist:"Trào lưu cá nhân hóa đồ dùng hằng ngày: ốp điện thoại in ảnh mèo, balo in tên con…",
 fr:[["","Tout le monde a un porte-monnaie, un porte-clés, un téléphone portable, des cadres photo… Mais ces objets ne sont pas uniques. Alors aujourd'hui, les gens personnalisent leurs objets, c'est à la mode !"],["","Cette coque de téléphone avec la photo de votre chat est originale, ce sac à dos avec le prénom de votre enfant aussi ou cet étui pour tablette. C'est possible de personnaliser des objets petits ou grands, lourds ou légers, carrés, ronds ou rectangulaires… et des objets de marques aussi, par exemple des portefeuilles ou des valises."],["","Personnaliser les objets du quotidien est original et pratique !"]],
 qa:[["Vrai ou faux ? Un objet personnalisé est un objet unique.","Vrai : les objets normaux «ne sont pas uniques», donc on les personnalise."],["Est-ce que les objets personnalisés ont du succès ?","Oui, c'est à la mode !"],["Les objets sont personnalisés avec…","a. une photo · c. un prénom"],["Vrai ou faux ? Les grandes marques proposent aussi des objets personnalisés.","Vrai"],["Pour décrire un objet","Un cadre photo est carré / rond / rectangulaire. · La valise est lourde ≠ légère. · Le sac est petit ≠ grand."]],
 vi:`Ai cũng có ví đựng tiền xu, móc khoá, một điện thoại di động, những khung ảnh… nhưng những đồ vật này không phải duy nhất. Vì vậy ngày nay, mọi người cá nhân hoá đồ vật, rất thịnh hành.
Ốp điện thoại này với ảnh của con mèo của bạn là độc đáo, balo này cùng với họ tên của đứa trẻ, cùng với túi máy tính bảng. Có thể cá nhân hoá món đồ, đồ vật bé hoặc to, nặng hay nhẹ, hình vuông, tròn hoặc hình chữ nhật… và đồ vật có thương hiệu cũng vậy, ví dụ ví tiền hoặc vali.
Cá nhân hoá đồ vật hàng ngày thật độc đáo và hữu ích.`,
 note:"Câu 2 trên Canva em ghi F; đáp án đúng là Vrai.",
 vocab:[["personnaliser","cá nhân hóa"],["un porte-monnaie","ví đựng tiền xu"],["un porte-clés","móc khóa"],["un cadre photo","khung ảnh"],["une coque de téléphone","ốp điện thoại"],["un étui","bao, túi đựng"],["original(e)","độc đáo"],["quotidien(ne)","hằng ngày"],["les marques (f)","đồ có thương hiệu"],["un portefeuille","ví"],["une valise","vali"],["tout le monde","mọi người"],["c'est à la mode","đang thịnh hành"],["lourd ≠ léger","nặng ≠ nhẹ"],["carré, rond, rectangulaire","vuông, tròn, chữ nhật"]]},

{id:"r-mariage",b:"b7",topic:"Quần áo & đồ vật",kind:"Transcription",title:"Des vêtements pour un mariage",
 gist:"Hai vợ chồng tìm đồ để dự đám cưới cháu ở Nice đầu tháng 6.",
 vi:`Người bán hàng: Xin chào
Khách hàng: Xin chào bạn, chồng tôi và tôi, chúng tôi muốn tìm quần áo cho lễ cưới. Cháu trai của chúng tôi sẽ cưới vào đầu tháng 6
Người bán: Quần áo thanh lịch, thế thì một bộ vét cho ông, và bà thích váy dài hay quần cùng áo vét?
Khách hàng: Váy dài nha, tôi tìm cái nào đẹp và hợp mốt. Và ở Nice, đầu tháng 6, sẽ nóng, vậy thì tôi sẽ thích váy hơn
Người bán: Còn ông, ông thích bộ vét màu xám, xanh hay be?
Khách hàng: Vào mùa xuân, tôi không thích mặc màu xám. Vậy thì màu be hoặc xanh nhé
Người bán: Ok. Hai người mặc size nào?
Khách hàng: Nam 44, nữ 40
Người bán: À, ông ơi, chúng tôi bán cả giày với bộ vét nữa ạ
Khách hàng: Tuyệt, cho tôi đôi giày màu đen
Người bán: Cỡ giày ông là bao nhiêu?
Khách hàng: Của tôi 45. Váy đẹp đó, Rose
— Cảm ơn! Bộ com lê nào bạn thích?
— Bộ màu xanh
— Hợp đấy
— Chuẩn… cùng với váy và bộ com lê, mình trông thật thanh lịch tại lễ cưới`,
 qa:[["Pourquoi ?","pour un mariage"],["Quand ?","début juin"],["Madame choisit…","une robe, parce qu'il va faire chaud"],["Ils achètent","le costume bleu, des chaussures noires, une robe"]],
 vocab:[["un mariage","đám cưới"],["le neveu","cháu trai"],["début juin","đầu tháng 6"],["à la mode","hợp mốt"],["élégant(e)","thanh lịch"],["beige","màu be"],["au printemps","vào mùa xuân"],["il va faire chaud","trời sẽ nóng"],["la pointure","cỡ giày"]]},

{id:"r-jules",b:"b7",topic:"Quần áo & đồ vật",kind:"Transcription",title:"Un cadeau pour tata",
 gist:"Bố và con trai 10 tuổi đi mua loa làm quà cho cô; cậu bé đòi tai nghe không dây.",
 vi:`J: Bố ơi, cái này là gì thế?
Bố: Sạc dự phòng con
J: Nó dùng để làm gì ạ?
Bố: Sạc dự phòng cho điện thoại
J: À… xem tai nghe không dây này. Con thích. Bố ơi…
Bố: Không, J, chúng ta ở đây để mua loa nhỏ cho cô
J: Nhưng nó cũng sắp tới sinh nhật con và con cũng muốn có tai nghe không dây
Bố: Con mới 10 tuổi và con không có điện thoại smartphone! Loa… vậy thì con thích loa màu đỏ hay màu xanh?
J: Màu đỏ ạ
Bố: Ok… màu mà cô thích… ok, chúng ta mua loa đỏ! Đi trả tiền thôi
J: Bố, bao này dùng để làm gì?
Bố: Dùng để đựng máy tính bảng
J: Bố có bao đúng không?
Bố: Ừ, bố có một cái cá nhân hoá, cùng với một tấm ảnh của chúng ta trượt tuyết
J: Ahh ok
Bố: Nó là một tấm hình đẹp
J: Con cực thích có những tấm ảnh này trong nhà
Bố: Ý hay đó, vậy thì chúng ta mua khung ảnh đi… để xem, có khung vuông, chữ nhật và tròn
J: Khung tròn đi bố
Bố: Ok, khung này thật đẹp và nhẹ`,
 qa:[["Ils achètent","une enceinte rouge, un cadre photo rond"],["L'étui sert à…","ranger une tablette"]],
 vocab:[["une batterie externe","sạc dự phòng"],["Ça sert à quoi ?","Cái này dùng để làm gì?"],["des écouteurs sans fil","tai nghe không dây"],["une petite enceinte","loa nhỏ"],["tata","cô, dì (cách gọi thân mật)"],["un étui pour tablette","bao máy tính bảng"],["un cadre rond","khung ảnh tròn"],["léger / légère","nhẹ"],["payer","trả tiền"]]},

{id:"r-raiponce",b:"b7",topic:"Hoạt động hằng ngày",kind:"Bài hát",title:"Où est la vraie vie ? (Raiponce)",
 gist:"Bài hát kể một ngày của Raiponce trong tòa tháp: dọn nhà, đọc sách, vẽ, làm bánh… và tự hỏi cuộc sống thật ở đâu. Tìm các động từ và dạng nguyên mẫu.",
 fr:[["","Sept heures, je me réveille et dehors il fait clair"],["","Vite, je balaie, il faut que la maison brille"],["","Je cire, je frotte, je range et je chasse la poussière"],["","Je nettoie chaque placard jusqu'à sept heures et quart"],["","Ensuite, je lis un livre et même deux ou trois"],["","J'ajoute quelques couleurs qui ne plaisent qu'à moi"],["","Puis c'est guitare, tricot, gâteau"],["","Et quelques fois, je me demande où est la vraie vie ?"],["","Après-midi, c'est puzzle, fléchettes et cookies"],["","Papier mâché, danse classique, échecs et mat"],["","Poterie, théâtre de marionnettes et bougies"],["","Gymnastique, arts plastiques"],["","Corde et Pascal m'épate"],["","Puis je relis mes livres, je rêve d'aventure"],["","J'ajoute de la couleur, il en manque, j'en suis sûre"],["","Ensuite, je brosse, je brosse, et brosse ma chevelure"],["","Dans cette prison où j'ai grandi"],["","Et je me demande et demande"],["","Et demande et demande"],["","Où se cache la vraie vie ?"],["","Et demain soir, s'élèvent les lumières"],["","Comme c'est le jour de mon anniversaire"],["","À quoi ressemble cette soirée d'été ?"],["","Je suis plus grande, je dois pouvoir y aller"]],
 vi:`7 giờ, tui thức dậy và bên ngoài trời trong xanh
Nhanh nhanh, tui quét nhà, nhà sáng bóng
Tui đánh bóng, chà cọ, dọn dẹp và tui quét bụi
Tui làm sạch từng tủ tới 7 giờ 15
Sau đó, tui đọc sách và thậm chí 2 hoặc 3 quyển
Tui thêm vài màu sắc mà chỉ mình tui thích
Thêm nữa là đàn, đan len, làm bánh
Đôi khi, tui tự hỏi cuộc sống đích thực đang nơi đâu?
Buổi chiều, có puzzle, phóng phi tiêu và bánh quy
Giấy bồi, ballet, chiếu tướng
Làm gốm, diễn kịch múa rối, và đúc nến
Tập gym, học mỹ thuật
Nhảy dây và Pascal làm tui ngạc nhiên
Hơn nữa, tui đọc lại những cuốn sách, tui mơ về những chuyến phiêu lưu
Tui thêm vào màu sắc, thiếu màu gì đó, tui chắc chắn
Sau đó, tui chải chải và chải lại tóc
Trong nhà tù này nơi tui lớn lên
Và tui tự hỏi và tự hỏi
Và tự hỏi và tự hỏi
Cuộc sống thực đang ở đâu?
Và tối mai, những đốm sáng sẽ bay lên
Vì là ngày sinh nhật tui
Đêm mùa hè này trông như thế nào?
Tui lớn hơn rồi, tui phải có thể đi tới đó`,
 vocab:[["se réveiller","thức dậy"],["il fait clair","trời sáng"],["balayer","quét nhà"],["il faut que…","cần phải"],["briller","sáng bóng"],["cirer","đánh bóng (sáp)"],["frotter","chà, cọ"],["ranger","dọn dẹp, cất gọn"],["chasser la poussière","đuổi bụi, quét bụi"],["nettoyer","làm sạch"],["un placard","tủ âm tường"],["ajouter","thêm vào"],["plaire à","làm ai thích"],["le tricot","đan len"],["se demander","tự hỏi"],["les fléchettes (f)","phi tiêu"],["les échecs (m)","cờ vua"],["la poterie","làm gốm"],["une bougie","nến"],["épater","làm ngạc nhiên"],["relire","đọc lại"],["rêver de","mơ về"],["il en manque","còn thiếu"],["brosser","chải"],["la chevelure","mái tóc"],["grandir","lớn lên"],["se cacher","trốn, ẩn"],["s'élever","bay lên"],["ressembler à","trông giống"],["devoir / pouvoir","phải / có thể"]],
 note:"Hát theo karaoke: youtube.com/watch?v=s5gr7O8cSBA"},

{id:"r-activites",b:"b8",topic:"Hoạt động hằng ngày",kind:"Transcription",title:"Les activités des Français",
 gist:"Một nhà báo làm chương trình về hoạt động hằng ngày của người Pháp, phỏng vấn một người đàn ông về giờ giấc từ sáng đến tối và cuối tuần.",
 fr:[["Journaliste","Bonjour, monsieur, je suis journaliste. Je fais une émission sur les activités des Français. Vous voulez bien répondre à mes questions ?"],["L'homme","D'accord."],["Journaliste","À quelle heure vous vous levez ?"],["L'homme","Je me lève tous les jours à sept heures moins le quart."],["Journaliste","Qu'est-ce que vous faites le matin ?"],["L'homme","Je prends mon petit déjeuner, je me douche, je m'habille et je vais travailler."],["Journaliste","Le soir, vous rentrez à quelle heure ?"],["L'homme","J'arrête de travailler à dix-huit heures. Je suis à la maison à dix-huit heures vingt."],["Journaliste","À la maison, vous faites quoi ?"],["L'homme","Je m'occupe des enfants, je fais la cuisine, la vaisselle et parfois le ménage."],["Journaliste","Et le soir, qu'est-ce que vous faites ?"],["L'homme","J'aime beaucoup lire et jouer à des jeux vidéo."],["Journaliste","Le week-end, vous faites des sorties ?"],["L'homme","Oui, avec ma femme et mes enfants nous allons souvent au cinéma et au musée."],["Journaliste","Merci beaucoup, monsieur, bonne journée !"],["L'homme","À vous aussi !"]],
 vi:`Nhà báo: Chào anh, tôi là nhà báo. Tôi làm chương trình về các hoạt động của người Pháp. Anh có sẵn lòng trả lời câu hỏi của tôi không?
Người đàn ông: Được.
Nhà báo: Anh dậy lúc mấy giờ?
Người đàn ông: Ngày nào tôi cũng dậy lúc 7 giờ kém 15.
Nhà báo: Buổi sáng anh làm gì?
Người đàn ông: Tôi ăn sáng, tắm, mặc quần áo rồi đi làm.
Nhà báo: Buổi tối anh về nhà lúc mấy giờ?
Người đàn ông: Tôi nghỉ làm lúc 18 giờ. 18 giờ 20 là tôi về đến nhà.
Nhà báo: Ở nhà anh làm gì?
Người đàn ông: Tôi trông con, nấu ăn, rửa bát và thỉnh thoảng dọn nhà.
Nhà báo: Thế buổi tối anh làm gì?
Người đàn ông: Tôi rất thích đọc sách và chơi điện tử.
Nhà báo: Cuối tuần anh có đi chơi không?
Người đàn ông: Có, tôi cùng vợ con thường đi xem phim và đi bảo tàng.
Nhà báo: Cảm ơn anh nhiều, chúc anh một ngày tốt lành!
Người đàn ông: Chị cũng vậy nhé!`,viRef:1,
 qa:[["a. La journaliste fait une émission sur…","les activités des Français"],["b. L'homme se lève…","à 6 h 45 (sept heures moins le quart)"],["c. Le matin, il prend son petit déjeuner, …","se douche, s'habille et va travailler"],["d. Il rentre à…","18 h 20"],["e. Il s'occupe des enfants, il…","cuisine, et il fait la vaisselle"],["f. Le week-end, avec sa famille, ils vont…","souvent au cinéma et au musée"],["Đánh dấu trong bài","vouloir: Vous voulez bien… · Động từ phản thân: vous vous levez, je me lève, je me douche, je m'habille, je m'occupe"]],
 vocab:[["une émission","chương trình (TV, radio)"],["Vous voulez bien… ?","Anh có sẵn lòng…?"],["se lever","thức dậy"],["tous les jours","mỗi ngày"],["sept heures moins le quart","7 giờ kém 15"],["prendre le petit déjeuner","ăn sáng"],["se doucher","tắm vòi sen"],["s'habiller","mặc quần áo"],["rentrer","về nhà"],["arrêter de + V-inf","dừng làm gì"],["s'occuper de","chăm sóc, lo cho"],["faire la cuisine","nấu ăn"],["faire la vaisselle","rửa bát"],["faire le ménage","dọn nhà"],["faire la lessive","giặt đồ"],["parfois / souvent / rarement","thỉnh thoảng / thường / hiếm khi"],["faire des sorties","đi chơi"],["Bonne journée !","Chúc một ngày tốt lành!"]]},

{id:"r-series",b:"b8",topic:"Miêu tả người",kind:"Transcription",title:"Une série à suivre !",
 src:"Édito A1, F : Une série à suivre !",
 gist:"Jade và Léa gọi điện nói về các phim bộ Pháp (Baron noir, Dix pour cent, Le Bureau des légendes) và miêu tả các diễn viên.",
 fr:[["Jade","Allô, Léa ? C'est Jade. Ça va ?"],["Léa","Oui, très bien, et toi ?"],["Jade","Bien. Qu'est-ce que tu fais ?"],["Léa","Je viens de faire la vaisselle et je regarde un film."],["Jade","Moi, je préfère les séries. Stan et moi, nous venons de regarder un épisode de Baron noir. Une série politique avec Kad Merad."],["Léa","Kad Merad ? C'est qui ?"],["Jade","Mais tu sais, il est brun, il a la barbe et il est un peu chauve."],["Léa","Ah oui ! Et elle est bien cette série ?"],["Jade","Oui, très bien. Et toi, tu regardes des séries ?"],["Léa","J'aime beaucoup Dix pour cent."],["Jade","Ah oui, c'est avec… Comment elle s'appelle déjà ? Elle est grande, mince, blonde et elle a les yeux verts."],["Léa","Camille Cottin ? Mais elle n'est pas blonde, elle a les cheveux châtains."],["Jade","Oui, peut-être. Elle parle de quoi, cette série ?"],["Léa","D'une agence d'acteurs. C'est très sympa !"],["Jade","Ok."],["Léa","Je veux aussi regarder la nouvelle saison du Bureau des légendes. Elle vient de commencer. J'adore l'acteur principal, Mathieu Kassovitz !"],["Jade","C'est vrai, il est beau avec ses cheveux bruns et ses yeux noirs. J'aime beaucoup son grand nez. Il est original !"],["Léa","C'est surtout un très bon acteur ! Et cette série est géniale."],["Jade","De quoi elle parle ?"],["Léa","Des services secrets. Dans le premier épisode, Mathieu Kassovitz arrive à Paris. Il vient de finir une mission dans un pays étranger avec une fausse identité. Regardez, Stan et toi, vous allez adorer !"],["Jade","D'accord, merci. Bonne soirée !"],["Léa","Bonne soirée à toi aussi ! Salut !"]],
 vi:`Jade: Alô, Léa? Jade đây. Khỏe không?
Léa: Khỏe lắm, còn cậu?
Jade: Ổn. Cậu đang làm gì đấy?
Léa: Mình vừa rửa bát xong và đang xem phim.
Jade: Mình thì thích phim bộ hơn. Stan và mình vừa xem một tập Baron noir. Phim chính trị có Kad Merad.
Léa: Kad Merad? Ai vậy?
Jade: Cậu biết mà, tóc nâu, có râu, hơi hói.
Léa: À đúng rồi! Phim đó hay không?
Jade: Hay lắm. Còn cậu, cậu có xem phim bộ không?
Léa: Mình rất thích Dix pour cent.
Jade: À đúng, phim có… tên cô ấy là gì nhỉ? Cao, mảnh khảnh, tóc vàng, mắt xanh lá.
Léa: Camille Cottin á? Nhưng cô ấy đâu có tóc vàng, tóc cô ấy màu hạt dẻ.
Jade: Ừ, chắc vậy. Phim đó nói về gì?
Léa: Về một công ty quản lý diễn viên. Dễ thương lắm!
Jade: Ok.
Léa: Mình cũng muốn xem mùa mới của Le Bureau des légendes. Nó vừa mới chiếu. Mình mê nam chính, Mathieu Kassovitz!
Jade: Đúng thật, anh ấy đẹp trai với mái tóc nâu và đôi mắt đen. Mình rất thích cái mũi to của anh ấy. Độc đáo ghê!
Léa: Quan trọng là anh ấy diễn rất giỏi! Và phim này tuyệt lắm.
Jade: Nó nói về gì?
Léa: Về tình báo. Ở tập đầu, Mathieu Kassovitz đến Paris. Anh ấy vừa hoàn thành một nhiệm vụ ở nước ngoài với danh tính giả. Cậu với Stan xem đi, sẽ mê cho xem!
Jade: Ok, cảm ơn nhé. Buổi tối vui vẻ!
Léa: Cậu cũng vậy! Bye!`,viRef:1,
 qa:[["Associez les séries et leur thème","Le Bureau des légendes → les services secrets · Dix pour cent → la vie des acteurs et le monde du cinéma · Baron noir → la politique"],["Les acteurs","Camille Cottin : Dix pour cent · Mathieu Kassovitz : Le Bureau des légendes · Kad Merad : Baron noir"],["Jade et Stan viennent de regarder un épisode de quelle série ?","Baron noir"],["Quelle série Léa veut regarder ? Pourquoi ?","Le Bureau des légendes : la nouvelle saison vient de commencer et elle adore l'acteur principal."],["Passé récent (venir de + V-inf)","je viens de faire, nous venons de regarder, elle vient de commencer, il vient de finir"],["Futur proche (aller + V-inf)","vous allez adorer"]],
 vocab:[["venir de + V-inf","vừa mới làm gì"],["aller + V-inf","sắp làm gì"],["une série","phim bộ"],["un épisode / une saison","tập phim / mùa phim"],["brun(e)","tóc nâu sẫm"],["avoir la barbe","có râu"],["chauve","hói"],["mince","mảnh khảnh"],["blond(e)","tóc vàng"],["les cheveux châtains","tóc màu hạt dẻ"],["les yeux verts / noirs","mắt xanh lá / mắt đen"],["un grand nez","mũi to"],["Comment elle s'appelle déjà ?","Cô ấy tên gì ấy nhỉ?"],["une agence d'acteurs","công ty quản lý diễn viên"],["l'acteur principal","nam chính"],["surtout","nhất là"],["les services secrets","cơ quan tình báo"],["une fausse identité","danh tính giả"],["un pays étranger","nước ngoài"]]},

{id:"r-casting",b:"b8",topic:"Miêu tả người",kind:"Trang web",title:"Casting",
 src:"Édito A1, G : Casting",
 gist:"Trang tuyển diễn viên cho phim «L'anniversaire»: miêu tả ngoại hình và tính cách 4 nhân vật Arthur, Marion, Patrick và Martine.",
 fr:[["","Pour notre film, L'anniversaire, nous cherchons 4 acteurs."],["Arthur","(23 ans) : il a la moustache et les yeux marron. Il est drôle et sociable. Il aime faire la fête avec ses amis. Il sort souvent !"],["Marion","(24 ans) : elle est petite et elle a les cheveux courts. Elle est sympa et bavarde. Elle travaille tard et elle ne dort pas beaucoup."],["Patrick","le père d'Arthur (50 ans) : il est mince et il a les cheveux gris. Il est calme, sérieux et timide. Il aime rester à la maison avec son gros chien."],["Martine","la mère d'Arthur (50 ans) : elle a les cheveux roux et frisés. Elle est dynamique et généreuse. Elle part souvent en week-end sans son mari."],["Histoire","Arthur et ses parents sortent pour fêter l'anniversaire d'Arthur. Ils vont au restaurant. Ils rencontrent Marion, la serveuse, et une aventure étrange commence !"],["","Casting : le 12 et le 13 février. Envoyez votre photo à cette adresse : anniversaire@gmail.com"]],
 vi:`Cho bộ phim «L'anniversaire» (Sinh nhật), chúng tôi tìm 4 diễn viên.
Arthur (23 tuổi): có ria mép, mắt nâu. Anh ấy vui tính và hòa đồng. Anh thích tiệc tùng với bạn bè. Anh hay đi chơi!
Marion (24 tuổi): cô ấy nhỏ người, tóc ngắn. Cô ấy dễ thương và nói nhiều. Cô làm việc muộn và ngủ không nhiều.
Patrick, bố của Arthur (50 tuổi): ông gầy, tóc bạc. Ông điềm tĩnh, nghiêm túc và nhút nhát. Ông thích ở nhà với con chó to của mình.
Martine, mẹ của Arthur (50 tuổi): bà có tóc đỏ, xoăn. Bà năng động và hào phóng. Bà hay đi chơi cuối tuần mà không có chồng.
Cốt truyện: Arthur và bố mẹ đi chơi để mừng sinh nhật Arthur. Họ đến nhà hàng. Họ gặp Marion, cô phục vụ, và một cuộc phiêu lưu kỳ lạ bắt đầu!
Casting: ngày 12 và 13 tháng 2. Gửi ảnh của bạn đến địa chỉ: anniversaire@gmail.com`,viRef:1,
 qa:[["Quel est le titre du film ?","L'anniversaire"],["Où les quatre personnages se rencontrent dans le film ?","au restaurant"],["Comment participer au casting ?","Envoyer votre photo à anniversaire@gmail.com."],["a. Arthur a beaucoup d'amis : il est…","sociable"],["b. Marion est agréable : elle est…","sympa"],["c. Patrick ne parle pas beaucoup : il est…","timide"],["d. Martine fait beaucoup de choses : elle est…","dynamique"]],
 vocab:[["chercher","tìm"],["avoir la moustache","có ria mép"],["les yeux marron","mắt nâu"],["drôle","vui tính"],["sociable","hòa đồng"],["faire la fête","tiệc tùng"],["petit(e)","nhỏ người, thấp"],["les cheveux courts","tóc ngắn"],["sympa","dễ thương"],["bavard(e)","nói nhiều"],["tard","muộn"],["mince","gầy, mảnh khảnh"],["les cheveux gris","tóc bạc"],["calme, sérieux, timide","điềm tĩnh, nghiêm túc, nhút nhát"],["rester à la maison","ở nhà"],["les cheveux roux et frisés","tóc đỏ và xoăn"],["dynamique","năng động"],["généreux / généreuse","hào phóng"],["le mari","chồng"],["fêter l'anniversaire","mừng sinh nhật"],["la serveuse","cô phục vụ"],["se rencontrer","gặp nhau"],["une aventure étrange","cuộc phiêu lưu kỳ lạ"]]},

{id:"r-alicia",b:"b8",topic:"Miêu tả người",kind:"Transcription",title:"On choisit un personnage",
 gist:"Tom rủ Alicia chơi điện tử: hai người tạo nhân vật nữ, chọn ngoại hình rồi chọn một ưu điểm và một khuyết điểm.",
 fr:[["Alicia","Tom, tu es là ? Qu'est-ce que tu fais ? Tu dors ?"],["Tom","Non, je ne dors pas ! Je viens de lire une BD et maintenant je joue à un jeu vidéo. Et toi ?"],["Alicia","Je viens de regarder une série et à 20 heures je sors avec des amis. Mais maintenant je suis libre !"],["Tom","Tu veux jouer avec moi ?"],["Alicia","Pourquoi pas ! J'ai 45 minutes, ça va ?"],["Tom","Oui, 45 minutes c'est bien."],["Alicia","Comment on fait ?"],["Tom","Pour commencer, on choisit un personnage."],["Alicia","D'accord."],["Tom","Tu préfères un homme ou une femme ?"],["Alicia","Une femme, bien sûr !"],["Tom","Grande ou petite ?"],["Alicia","Grande."],["Tom","Et pour les cheveux ?"],["Alicia","Courts et bruns."],["Tom","Et les yeux ?"],["Alicia","Bleus."],["Tom","Voilà, c'est bon pour toi ?"],["Alicia","C'est parfait. Elle est belle ! Et pour le caractère ?"],["Tom","Il y a une liste de qualités et de défauts. Tu choisis une qualité et un défaut."],["Alicia","Hum… Je choisis courageuse et bavarde !"],["Tom","Comme toi. Et comment elle s'appelle ?"],["Alicia","Alicia, comme moi !"],["Tom","Ah ! Ah ! On peut commencer le jeu !"]],
 vi:`Alicia: Tom, cậu có đó không? Đang làm gì đấy? Ngủ à?
Tom: Không, mình không ngủ! Mình vừa đọc truyện tranh xong và giờ đang chơi điện tử. Còn cậu?
Alicia: Mình vừa xem phim bộ xong, 20 giờ mình đi chơi với bạn. Nhưng giờ thì rảnh!
Tom: Cậu muốn chơi với mình không?
Alicia: Sao lại không! Mình có 45 phút, được không?
Tom: Được, 45 phút là ổn.
Alicia: Chơi thế nào?
Tom: Đầu tiên, mình chọn một nhân vật.
Alicia: Ok.
Tom: Cậu thích nam hay nữ?
Alicia: Nữ, tất nhiên rồi!
Tom: Cao hay thấp?
Alicia: Cao.
Tom: Còn tóc?
Alicia: Ngắn và nâu.
Tom: Còn mắt?
Alicia: Xanh dương.
Tom: Rồi, vậy được chưa?
Alicia: Hoàn hảo. Cô ấy đẹp quá! Còn tính cách?
Tom: Có một danh sách ưu điểm và khuyết điểm. Cậu chọn một ưu điểm và một khuyết điểm.
Alicia: Hừm… Mình chọn dũng cảm và nói nhiều!
Tom: Giống cậu. Thế cô ấy tên gì?
Alicia: Alicia, giống mình!
Tom: Haha! Bắt đầu chơi thôi!`,viRef:1,
 qa:[["Tom vient de…","a. lire une BD"],["Qu'est-ce qu'Alicia fait à 20 h ?","Alicia sort avec des amis."],["Qu'est-ce que Tom et Alicia font ensemble ?","Ils jouent à un jeu vidéo."],["Fiche du personnage","Corps : grande · Cheveux : courts, bruns · Yeux : bleus · Caractère : courageuse, bavarde · Prénom : Alicia"]],
 vocab:[["Tu es là ?","Cậu có đó không?"],["une bande dessinée (BD)","truyện tranh"],["jouer à un jeu vidéo","chơi điện tử"],["libre","rảnh"],["Pourquoi pas !","Sao lại không!"],["Comment on fait ?","Làm thế nào?"],["pour commencer","đầu tiên, để bắt đầu"],["un personnage","nhân vật"],["bien sûr","tất nhiên"],["le caractère","tính cách"],["les qualités ≠ les défauts","ưu điểm ≠ khuyết điểm"],["courageux / courageuse","dũng cảm"],["bavard(e)","nói nhiều"],["comme toi / comme moi","giống cậu / giống mình"]]},

{id:"r-meubles",b:"b9",topic:"Nhà cửa",kind:"Transcription",title:"On bouge les meubles !",
 src:"Édito A1, page 104, C : On bouge les meubles ! (piste 103)",
 gist:"Hai vợ chồng dùng một trang web để thử sắp xếp đồ đạc trong phòng khách. Luyện giới từ chỉ vị trí.",
 fr:[["La femme","Qu'est-ce que tu regardes ?"],["L'homme","J'ai trouvé un site internet génial !"],["La femme","Ça alors ! C'est notre salon ? Et on peut mettre les meubles ?"],["L'homme","Oui, regarde. Je clique sur « Meubles ». Je mets le canapé là. Je place la télé en face du canapé. Je place la table basse devant le canapé, la table derrière le canapé avec les chaises et le tapis sous la table."],["La femme","On peut mettre une lampe à droite du canapé et une plante à gauche du canapé."],["L'homme","Pourquoi pas. Et le tableau ?"],["La femme","Il est bien là, entre les deux fenêtres, non ?"],["L'homme","Et pour l'aquarium ?"],["La femme","On va acheter un petit meuble et mettre l'aquarium sur ce meuble, à côté de la fenêtre de gauche."],["L'homme","Bonne idée !"]],
 vi:`Vợ: Anh đang xem gì thế?
Chồng: Anh tìm được một trang web hay lắm!
Vợ: Ơ kìa! Phòng khách nhà mình à? Mà còn đặt được đồ đạc vào nữa?
Chồng: Ừ, nhìn này. Anh bấm vào «Đồ đạc». Anh để ghế sofa ở đây. Anh đặt tivi đối diện sofa. Anh đặt bàn trà trước sofa, bàn ăn sau sofa cùng mấy cái ghế, và tấm thảm dưới bàn.
Vợ: Mình có thể để một cái đèn bên phải sofa và một chậu cây bên trái sofa.
Chồng: Được đấy. Còn bức tranh?
Vợ: Để ở đó đẹp mà, giữa hai cửa sổ, nhỉ?
Chồng: Thế còn bể cá?
Vợ: Mình sẽ mua một cái kệ nhỏ và đặt bể cá lên kệ, cạnh cửa sổ bên trái.
Chồng: Ý hay đấy!`,viRef:1,
 qa:[["Giới từ chỉ vị trí trong bài","sur · en face de · devant · derrière · sous · à droite de · à gauche de · entre · à côté de"],["Vị trí đồ đạc","la télé en face du canapé · la table basse devant le canapé · la table derrière le canapé · le tapis sous la table · la lampe à droite du canapé · la plante à gauche du canapé · le tableau entre les deux fenêtres · l'aquarium sur un petit meuble, à côté de la fenêtre de gauche"]],
 vocab:[["un site internet","trang web"],["génial","tuyệt"],["Ça alors !","Ơ kìa!"],["les meubles (m)","đồ đạc"],["cliquer sur","bấm vào"],["mettre / placer","đặt, để"],["le canapé","ghế sofa"],["la télé","tivi"],["la table basse","bàn trà"],["les chaises (f)","ghế"],["le tapis","thảm"],["la lampe","đèn"],["la plante","cây cảnh"],["le tableau","bức tranh"],["la fenêtre","cửa sổ"],["l'aquarium (m)","bể cá"],["sur ≠ sous","trên ≠ dưới"],["devant ≠ derrière","trước ≠ sau"],["en face de","đối diện"],["à droite de ≠ à gauche de","bên phải ≠ bên trái"],["entre","ở giữa"],["à côté de","bên cạnh"]],
 note:"Challenge của Pepe, bài em viết: Dans ma pièce, il y a un écran externe et un ordinateur sur la table. En face de la table, il y a un lit avec beaucoup de peluches. Dans ma chambre, il y a une armoire pour les vêtements."},

{id:"r-salon",b:"b9",topic:"Nhà cửa",kind:"Transcription",title:"Charlotte a déménagé",
 src:"Édito A1, page 106, L'essentiel : compréhension orale (piste 108)",
 gist:"Charlotte gọi video cho Camille, dẫn bạn đi xem căn hộ mới ở Nantes: các phòng, ban công, phòng khách với đồ mua ở chợ đồ cũ.",
 fr:[["Camille","Salut Charlotte !"],["Charlotte","Salut Camille ! Mais tu téléphones en visio maintenant ?"],["Camille","Ben oui, c'est sympa de se parler mais c'est bien de se voir aussi !"],["Charlotte","C'est vrai."],["Camille","Mais… Tu as déménagé ?"],["Charlotte","Oui, la semaine dernière."],["Camille","Super ! Comment il est cet appartement ? Il y a combien de pièces ?"],["Charlotte","Il y a un salon, une chambre, une cuisine, une salle de bains et des toilettes."],["Camille","Et il est grand ? Quelle est la surface ?"],["Charlotte","60 m²."],["Camille","C'est bien ! Je peux visiter ?"],["Charlotte","Oui bien sûr ! Et avec les nouvelles technologies, c'est pratique ! Alors… Ici, c'est l'entrée, à gauche, il y a ma chambre et à droite, il y a la cuisine et le salon."],["Camille","C'est sympa !"],["Charlotte","Oui, j'adore cet appartement. Alors, là, je vais sur le balcon ! Tu vois, devant l'immeuble, il y a un petit parc et derrière, un petit supermarché. Le métro est juste à côté."],["Camille","Pas mal ! Et il n'y a pas d'immeuble en face."],["Charlotte","C'est vrai, ça aussi c'est super… Et pour finir la visite, le salon ! Regarde, j'ai acheté ces meubles au vide-grenier du quartier. J'ai changé aussi la couleur des murs et j'ai décoré le salon avec ce tableau."],["Camille","C'est ton chat sous la table basse ?"],["Charlotte","Oui, il adore cet endroit. Et tu viens quand à Nantes ?"],["Camille","Le mois prochain, pour mon travail."],["Charlotte","Parfait ! On se voit le mois prochain alors !"]],
 vi:`Camille: Chào Charlotte!
Charlotte: Chào Camille! Giờ cậu gọi video luôn à?
Camille: Ừ, nói chuyện thì vui nhưng nhìn thấy nhau cũng thích chứ!
Charlotte: Đúng thật.
Camille: Mà… cậu chuyển nhà rồi à?
Charlotte: Ừ, tuần trước.
Camille: Tuyệt! Căn hộ thế nào? Có mấy phòng?
Charlotte: Có phòng khách, phòng ngủ, bếp, phòng tắm và nhà vệ sinh.
Camille: Có rộng không? Diện tích bao nhiêu?
Charlotte: 60 m².
Camille: Được đấy! Cho mình xem nhà được không?
Charlotte: Được chứ! Có công nghệ mới tiện thật! Rồi… Đây là lối vào, bên trái là phòng ngủ của mình, bên phải là bếp và phòng khách.
Camille: Dễ thương ghê!
Charlotte: Ừ, mình mê căn hộ này lắm. Giờ mình ra ban công nhé! Cậu thấy không, trước tòa nhà có một công viên nhỏ, phía sau có một siêu thị nhỏ. Ga tàu điện ngầm ở ngay bên cạnh.
Camille: Không tệ! Mà đối diện lại không có tòa nhà nào.
Charlotte: Đúng, cái đó cũng tuyệt… Và để kết thúc chuyến tham quan, phòng khách! Nhìn này, mình mua đồ đạc này ở chợ đồ cũ trong khu. Mình cũng đổi màu tường và trang trí phòng khách bằng bức tranh này.
Camille: Con mèo của cậu dưới bàn trà kia à?
Charlotte: Ừ, nó mê chỗ đó lắm. Thế khi nào cậu đến Nantes?
Camille: Tháng sau, vì công việc.
Charlotte: Tuyệt! Vậy tháng sau gặp nhé!`,viRef:1,
 qa:[["Quand Charlotte a déménagé ?","la semaine dernière"],["Quelle est la surface de son nouvel appartement ?","60 m²"],["Où se trouve sa chambre ?","à gauche de l'entrée"],["Où Charlotte a trouvé les meubles de son salon ?","au vide-grenier du quartier"],["Où est le chat ?","sous la table basse"]],
 vocab:[["téléphoner en visio","gọi video"],["déménager","chuyển nhà"],["la semaine dernière","tuần trước"],["Il y a combien de pièces ?","Có mấy phòng?"],["la pièce","phòng (nói chung)"],["la salle de bains","phòng tắm"],["les toilettes (f)","nhà vệ sinh"],["la surface","diện tích"],["l'entrée (f)","lối vào"],["le balcon","ban công"],["l'immeuble (m)","tòa nhà chung cư"],["juste à côté","ngay bên cạnh"],["un vide-grenier","chợ đồ cũ"],["les murs (m)","tường"],["décorer","trang trí"],["cet endroit","chỗ này"],["le mois prochain","tháng sau"],["la bouilloire","ấm siêu tốc"],["la hotte (aspirante)","máy hút mùi"],["le parquet","sàn gỗ"],["la chasse d'eau","nút xả bồn cầu"],["l'oreiller ≠ le coussin","gối nằm ≠ gối tựa"],["le drap","ga giường"],["la lampe de chevet","đèn đầu giường"],["la machine à coudre","máy may"]]},

{id:"r-annonce",b:"b9",topic:"Nhà cửa",kind:"Rao vặt",title:"Comprendre une petite annonce",
 src:"Édito A1, Comprendre une petite annonce",
 gist:"Một tin rao cho thuê căn hộ ở Valence, viết tắt kiểu rao vặt. Tìm nghĩa của các từ viết tắt.",
 fr:[["Valence","Agréable F3, 70 m², 2 ch., cuis. éq., 1 sdb, 4e ét. avec asc. 950 € par mois"],["Viết đầy đủ","Agréable appartement trois pièces, 70 m², 2 chambres, cuisine équipée, 1 salle de bains, 4e étage avec ascenseur. 950 € par mois."]],
 vi:`Căn hộ 3 phòng dễ chịu, 70 m², 2 phòng ngủ, bếp có sẵn thiết bị, 1 phòng tắm, tầng 4 có thang máy. 950 € mỗi tháng.`,viRef:1,
 qa:[["appt. T3 ou F3","appartement trois pièces"],["ch.","chambre"],["cuis. éq.","cuisine équipée"],["ét.","étage"],["asc.","ascenseur"],["sdb","salle de bains"]],
 vocab:[["une petite annonce","tin rao vặt"],["un appartement trois pièces (T3, F3)","căn hộ 3 phòng"],["la chambre","phòng ngủ"],["une cuisine équipée","bếp có sẵn thiết bị"],["l'étage (m)","tầng"],["au 4e étage","ở tầng 4"],["l'ascenseur (m)","thang máy"],["par mois","mỗi tháng"],["louer","thuê"],["le loyer","tiền thuê nhà"]]},

{id:"r-forum",b:"t10",topic:"Sức khỏe",kind:"Diễn đàn",title:"Forum Santé",
 src:"Édito A1, A : Forum Santé",
 gist:"Jonathan đau lưng, Sophie mất ngủ. Mọi người chia sẻ giải pháp: bác sĩ chuyên khoa, ứng dụng tập ở nhà, bài tập thở.",
 fr:[["Jonathan","Bonjour à tous ! J'ai 40 ans, j'adore le sport mais j'ai souvent mal au dos. Je suis allé chez mon médecin, j'ai lu des articles, j'ai fait des recherches pour comprendre le problème et trouver une solution, mais sans résultat. Je suis inquiet."],["Vincent","Salut Jonathan, moi aussi, j'ai eu mal au dos l'année dernière. Alors, je suis allé voir un médecin spécialiste du dos pour faire des exercices. Maintenant, j'utilise l'application « Activ' Dos » et je fais mes exercices à la maison. J'utilise aussi cette application pour muscler mon ventre, mes bras et mes jambes. J'ai pu recommencer mon activité préférée, le jogging. Faire du sport, c'est agréable ! Je me sens bien !"],["Jonathan","Moi, j'adore le ski mais aujourd'hui, je ne peux pas skier. Sans cette activité, je suis malheureux… Je vais prendre rendez-vous chez un spécialiste du dos ! Merci pour ce message positif !"],["Sophie","Moi, j'ai des problèmes de sommeil. Je dors 4 heures par nuit, donc j'ai mal à la tête, j'ai mal aux yeux. Je suis fatiguée et stressée."],["Anaïs","Moi aussi, j'ai eu des problèmes de sommeil. J'ai lu des messages sur des forums… mais je n'ai pas trouvé de bons conseils. Je suis allée chez le médecin mais je n'ai pas voulu prendre de médicaments. Alors, j'ai utilisé une application de relaxation « Petit bambou ». J'ai fait des exercices de respiration. J'ai appris à respirer par le nez et par la bouche, avec une main sur le ventre et j'ai retrouvé le sommeil."],["Sophie","Je suis contente pour toi ! Et merci pour ces informations ! Je vais tester la relaxation ! Enfin une solution !"]],
 vi:`Jonathan: Xin chào cả nhà! Tôi năm nay 40 tuổi, tôi thích thể thao nhưng tôi thường bị đau lưng. Tôi đã đi khám, tôi đã đọc báo. Tôi đã tìm kiếm để hiểu vấn đề và tìm giải pháp, nhưng không có kết quả. Tôi lo lắng.
Vincent: Chào Jonathan, tôi cũng vậy, tôi đau lưng từ năm trước. À thì, tôi đã đi gặp bác sĩ chuyên khoa về lưng để điều trị. Bây giờ, tôi sử dụng ứng dụng "Activ' Dos" và tôi tập ở nhà. Tôi cũng sử dụng ứng dụng này cho cơ bụng, tay, đùi của tôi. Tôi có thể giới thiệu hoạt động yêu thích của tôi, chạy bộ. Chơi thể thao, thật dễ chịu. Tôi cảm thấy khoẻ!
Jonathan: Tôi thích trượt tuyết nhưng bây giờ tôi không thể trượt được nữa. Không có những hoạt động này, tôi buồn… Tôi đã đặt lịch với bác sĩ chuyên khoa về lưng. Cảm ơn tin nhắn tích cực này.
Sophie: Tôi có vấn đề về giấc ngủ. Tôi ngủ 4 tiếng ban đêm, vì vậy tôi bị đau đầu, đau mắt. Tôi mệt mỏi và căng thẳng.
Anaïs: Tôi cũng thế, tôi có nhiều vấn đề về giấc ngủ. Tôi đã đọc tin nhắn trên diễn đàn… nhưng tôi không tìm thấy lời khuyên hay. Tôi đã đi tới bệnh viện nhưng tôi không muốn uống thuốc. Vậy thì, tôi sử dụng ứng dụng thư giãn "Petit Bambou". Tôi đã tập thể dục hít thở. Tôi học thở bằng mũi và bằng miệng, tay đặt lên bụng và tôi tìm lại được giấc ngủ.
Sophie: Tôi cảm thấy vui cho bạn! Và cảm ơn vì những thông tin này! Tôi sẽ thử thư giãn! Cuối cùng cũng có giải pháp.`,
 qa:[["Quel est le thème de ce forum ?","la santé : le mal de dos et les problèmes de sommeil"],["Associez","Jonathan → parle de ses problèmes de dos · Sophie → parle de ses problèmes de sommeil"],["Quelle activité Jonathan aimerait recommencer ? Pourquoi ?","le ski : sans cette activité, il est malheureux (mais il a mal au dos)"],["Que va faire Jonathan pour résoudre son problème de santé ? Et Sophie ?","Jonathan va prendre rendez-vous chez un spécialiste du dos. Sophie va tester la relaxation."],["Mots pour le haut du corps","le dos, les bras, le ventre, la tête (les jambes = bas du corps)"],["Exprimer une émotion positive","Je me sens bien. · C'est agréable. / Ça fait du bien. · Je suis en (pleine) forme. · Je suis content(e) (pour toi). / Je suis heureux, heureuse (pour toi)."],["Exprimer une émotion négative","Je suis inquiet, inquiète. · Je suis fatigué(e). · Je suis stressé(e). · Je suis malheureux, malheureuse, triste."],["Passé composé trong bài","je suis allé(e), j'ai lu, j'ai fait, j'ai eu, j'ai pu, je n'ai pas trouvé, je n'ai pas voulu, j'ai utilisé, j'ai appris, j'ai retrouvé"]],
 vocab:[["avoir mal au dos","đau lưng"],["un spécialiste du dos","bác sĩ chuyên khoa lưng"],["prendre rendez-vous","đặt lịch hẹn"],["inquiet / inquiète","lo lắng"],["muscler","tập cho săn chắc"],["le ventre","bụng"],["les bras (m)","cánh tay"],["les jambes (f)","chân"],["recommencer","bắt đầu lại"],["malheureux / malheureuse","buồn, không vui"],["des recherches (f)","tìm kiếm, nghiên cứu"],["sans résultat","không có kết quả"],["le sommeil","giấc ngủ"],["avoir mal à la tête","đau đầu"],["fatigué(e), stressé(e)","mệt, căng thẳng"],["un conseil","lời khuyên"],["prendre des médicaments","uống thuốc"],["la respiration / respirer","hơi thở / thở"],["se détendre","thư giãn"],["résoudre","giải quyết"],["enfin","cuối cùng"]],
 note:"Câu 4 trên Canva em ghi «le jogging»; jogging là môn của Vincent. Môn Jonathan muốn chơi lại là le ski."},

{id:"r-docteure",b:"t10",topic:"Sức khỏe",kind:"Transcription",title:"Bonjour docteure !",
 src:"Édito A1, page 117, B : Bonjour docteure ! (piste 117)",
 gist:"Hai buổi khám từ xa: một anh bị cảm, đau họng, sốt; một chị đau đầu gối sau khi chạy bộ.",
 fr:[["","Dialogue 1"],["Le patient","Bonjour docteure."],["La docteure","Bonjour, monsieur ! Qu'est-ce qui vous arrive ?"],["Le patient","Eh bien… J'ai un rhume, j'ai mal à la gorge et à la tête. Ça a commencé hier."],["La docteure","Et vous avez passé une bonne nuit ?"],["Le patient","Ben, j'ai dormi dix heures ! J'ai eu de la fièvre cette nuit…"],["La docteure","Et vous avez encore de la fièvre ce matin ?"],["Le patient","Oui, j'ai 39."],["La docteure","Est-ce que vous avez mal aux oreilles ?"],["Le patient","Non."],["La docteure","Vous toussez ?"],["Le patient","Un peu."],["La docteure","Et vous avez pris des médicaments ?"],["Le patient","Non."],["La docteure","Alors, vous allez prendre du paracétamol, du sirop pour la toux et un médicament pour le rhume. Vous buvez beaucoup d'eau ?"],["Le patient","Je bois un litre par jour."],["La docteure","Buvez 1,5 litre par jour, minimum. C'est important. Vous avez souvent mal à la tête ? Vous êtes souvent malade ?"],["Le patient","Non ! Je ne suis pas souvent malade… J'ai été malade une fois cette année, c'est tout."],["","Dialogue 2"],["La patiente","Bonjour, docteure !"],["La docteure","Bonjour, madame. Qu'est-ce qui vous arrive ?"],["La patiente","J'ai fait un footing il y a deux jours et j'ai eu mal au genou."],["La docteure","Et vous vous sentez comment aujourd'hui ?"],["La patiente","J'ai encore mal et je suis inquiète."],["La docteure","Ah ! La course à pied… Vous avez choisi un sport difficile pour les genoux !"],["La patiente","Oui, j'ai vu une émission la semaine dernière et j'ai appris ça… mais j'aime ce sport…"],["La docteure","Vous pesez combien ?"],["La patiente","Je pèse 60 kg."],["La docteure","Et quelle est votre taille ?"],["La patiente","Je mesure 1,68 m."],["La docteure","D'accord… Et vous avez de bonnes baskets ?"],["La patiente","Oui."],["La docteure","Bon, vous allez passer une radio du genou."],["La patiente","D'accord, docteure."]],
 vi:`Hội thoại 1
Bệnh nhân: Chào bác sĩ.
Bác sĩ: Chào anh! Anh bị sao vậy?
Bệnh nhân: Dạ… Tôi bị cảm, đau họng và đau đầu. Bắt đầu từ hôm qua.
Bác sĩ: Đêm qua anh ngủ có ngon không?
Bệnh nhân: Ờ, tôi ngủ mười tiếng! Đêm qua tôi bị sốt…
Bác sĩ: Sáng nay anh còn sốt không?
Bệnh nhân: Có, 39 độ.
Bác sĩ: Anh có đau tai không?
Bệnh nhân: Không.
Bác sĩ: Anh có ho không?
Bệnh nhân: Hơi hơi.
Bác sĩ: Anh đã uống thuốc gì chưa?
Bệnh nhân: Chưa.
Bác sĩ: Vậy anh sẽ uống paracétamol, siro ho và thuốc cảm. Anh có uống nhiều nước không?
Bệnh nhân: Tôi uống một lít mỗi ngày.
Bác sĩ: Uống tối thiểu 1,5 lít mỗi ngày nhé. Quan trọng đấy. Anh có hay đau đầu không? Anh có hay ốm không?
Bệnh nhân: Không! Tôi không hay ốm… Năm nay tôi ốm có một lần, thế thôi.
Hội thoại 2
Bệnh nhân: Chào bác sĩ!
Bác sĩ: Chào chị. Chị bị sao vậy?
Bệnh nhân: Hai hôm trước tôi chạy bộ và bị đau đầu gối.
Bác sĩ: Hôm nay chị thấy thế nào?
Bệnh nhân: Tôi vẫn còn đau và tôi lo lắm.
Bác sĩ: À! Chạy bộ… Chị chọn môn thể thao khó cho đầu gối đấy!
Bệnh nhân: Vâng, tuần trước tôi xem một chương trình và biết điều đó… nhưng tôi thích môn này…
Bác sĩ: Chị nặng bao nhiêu?
Bệnh nhân: Tôi nặng 60 kg.
Bác sĩ: Chị cao bao nhiêu?
Bệnh nhân: Tôi cao 1,68 m.
Bác sĩ: Được… Chị có giày thể thao tốt không?
Bệnh nhân: Có.
Bác sĩ: Thôi, chị sẽ đi chụp X-quang đầu gối.
Bệnh nhân: Vâng, thưa bác sĩ.`,viRef:1,
 qa:[["L'homme consulte le médecin parce qu'il a mal…","a. à la gorge · b. à la tête"],["Il a souvent des problèmes de santé ?","Non, il a été malade une fois cette année."],["La femme… (2 bonnes réponses)","a. a mal au genou · c. va passer une radio"],["Les médicaments dans la liste","le paracétamol, le sirop (la toux, la fièvre không phải là thuốc)"],["Au fait !","La téléconsultation est une consultation médicale à distance."],["Pour demander / dire le poids et la taille","Quel est votre poids ? / Vous pesez combien ? – Je pèse 60 kg. · Quelle est votre taille ? / Vous mesurez combien ? – Je mesure 1,68 m."],["Pour parler de sa santé","Le médecin : Qu'est-ce qui vous arrive ? · Vous vous sentez comment ? · Vous avez (encore) de la fièvre ? — Le malade : Je suis malade. · J'ai un rhume. · J'ai mal à la… / à l'… / au… / aux… · J'ai 39 °C."],["Passé composé trong bài","ça a commencé, vous avez passé, j'ai dormi, j'ai eu, vous avez pris, j'ai été, j'ai fait, vous avez choisi, j'ai vu, j'ai appris"]],
 vocab:[["Qu'est-ce qui vous arrive ?","Anh/chị bị sao vậy?"],["arriver","xảy ra"],["un rhume","cảm lạnh"],["avoir mal à la gorge","đau họng"],["avoir mal à la tête","đau đầu"],["avoir mal aux oreilles","đau tai"],["passer une bonne nuit","ngủ ngon"],["avoir de la fièvre","bị sốt"],["encore","vẫn còn, nữa"],["tousser / la toux","ho / cơn ho"],["prendre des médicaments","uống thuốc"],["le sirop","siro"],["boire → je bois, tu bois, il boit, nous buvons, vous buvez, ils boivent","uống"],["être malade","bị ốm"],["une fois","một lần"],["faire un footing","chạy bộ"],["il y a deux jours","hai ngày trước"],["le genou / les genoux","đầu gối"],["se sentir","cảm thấy"],["inquiet / inquiète","lo lắng"],["la course à pied","chạy bộ"],["une émission","chương trình (TV, radio)"],["peser","cân nặng"],["mesurer","cao (đo)"],["passer une radio","chụp X-quang"],["la téléconsultation","khám bệnh từ xa"]]},

{id:"r-marcher",b:"t10",topic:"Sức khỏe",kind:"Transcription",title:"Marcher, ça fait du bien !",
 src:"Édito A1, page 118, C : Marcher, ça fait du bien ! (piste 118)",
 gist:"Cháu trai (y tá) đến thăm bà. Bà khỏe mạnh, tự đi bộ ra hiệu thuốc, và hỏi cháu số của một nha sĩ cho hàng xóm. Luyện đại từ y.",
 fr:[["Le petit-fils","Mamie, tu es là !"],["Sa grand-mère","Oui, entre ! Je suis dans le salon !"],["Le petit-fils","Qu'est-ce que tu fais ?"],["Sa grand-mère","Je cherche le numéro de mon médecin."],["Le petit-fils","Tu es malade ?"],["Sa grand-mère","Non ! Je vais chez le médecin une fois par an pour un contrôle, mais je suis en bonne santé ! Je n'ai jamais de rhume, jamais de grippe !"],["Le petit-fils","Tu y vas aujourd'hui ?"],["Sa grand-mère","Je vais téléphoner et prendre un rendez-vous."],["Le petit-fils","Mais ton médecin ne fait pas de visite à domicile ?"],["Sa grand-mère","Si, mais je peux marcher, je suis en pleine forme ! Et marcher, ça fait du bien ! Parfois, quand je vais à la pharmacie, j'y vais en bus ! J'y achète de la vitamine C ou du paracétamol et je rentre à pied !"],["Le petit-fils","Mais c'est loin !"],["Sa grand-mère","Mais non ! Et le pharmacien est d'accord avec moi, marcher c'est important ! Et toi, à l'hôpital, ça se passe bien ? Infirmier, ça te plaît toujours ?"],["Le petit-fils","Oui, j'y travaille cinq jours par semaine maintenant. Je suis très content."],["Sa grand-mère","C'est bien… Et tu connais un bon dentiste ?"],["Le petit-fils","Tu as mal aux dents ?"],["Sa grand-mère","Non… C'est pour ma voisine."],["Le petit-fils","Ah ! Je vais te donner son nom et son numéro de téléphone."]],
 vi:`Cháu trai: Bà ơi, bà có nhà không!
Bà: Có, vào đi! Bà ở phòng khách!
Cháu trai: Bà đang làm gì thế?
Bà: Bà đang tìm số điện thoại bác sĩ của bà.
Cháu trai: Bà ốm à?
Bà: Không! Mỗi năm bà đi khám một lần để kiểm tra, nhưng bà khỏe mạnh! Bà chẳng bao giờ bị cảm, chẳng bao giờ bị cúm!
Cháu trai: Hôm nay bà đi à?
Bà: Bà sẽ gọi điện đặt lịch hẹn.
Cháu trai: Nhưng bác sĩ của bà không khám tại nhà à?
Bà: Có chứ, nhưng bà đi bộ được, bà khỏe re! Mà đi bộ thì tốt cho sức khỏe! Thỉnh thoảng, khi ra hiệu thuốc, bà đi xe buýt! Bà mua vitamin C hoặc paracétamol ở đó rồi đi bộ về!
Cháu trai: Nhưng xa lắm mà!
Bà: Đâu có! Dược sĩ cũng đồng ý với bà, đi bộ quan trọng lắm! Còn cháu, ở bệnh viện ổn chứ? Làm y tá, cháu vẫn thích chứ?
Cháu trai: Vâng, giờ cháu làm ở đó năm ngày một tuần. Cháu rất vui.
Bà: Tốt quá… Mà cháu có biết nha sĩ nào giỏi không?
Cháu trai: Bà đau răng à?
Bà: Không… Cho bà hàng xóm của bà.
Cháu trai: À! Cháu sẽ cho bà tên và số điện thoại của nha sĩ.`,viRef:1,
 qa:[["Pour sa santé, la grand-mère aime…","a. marcher"],["a. La grand-mère cherche le numéro de son médecin.","Vrai"],["b. Elle est malade.","Faux : elle est en bonne santé."],["c. Elle veut aller chez le médecin en bus.","Faux : elle va à la pharmacie en bus."],["Quelle est la profession de son petit-fils ?","Son petit-fils est infirmier."],["Est-ce qu'il aime son travail à l'hôpital ?","Oui, il aime son travail."],["Professions médicales dans la liste","l'infirmier, le pharmacien, le dentiste"],["Đại từ y trong bài","Tu y vas aujourd'hui ? · j'y vais en bus · J'y achète… · j'y travaille"],["Trả lời bằng y","Oui, ils y vont. / Non, ils n'y vont pas. · Oui, j'y travaille. / Non, je n'y travaille pas. · Oui, elle y est. / Non, elle n'y est pas. · Oui, mon médecin y habite. / Non, mon médecin n'y habite pas."]],
 vocab:[["Mamie","bà (cách gọi thân mật)"],["le petit-fils","cháu trai"],["chercher le numéro","tìm số điện thoại"],["un contrôle","kiểm tra định kỳ"],["une fois par an","mỗi năm một lần"],["être en bonne santé","khỏe mạnh"],["la grippe","cúm"],["prendre un rendez-vous","đặt lịch hẹn"],["une visite à domicile","khám tại nhà"],["en pleine forme","khỏe khoắn"],["ça fait du bien","tốt cho sức khỏe, dễ chịu"],["la pharmacie / le pharmacien","hiệu thuốc / dược sĩ"],["rentrer à pied","đi bộ về"],["loin","xa"],["ça se passe bien ?","mọi chuyện ổn chứ?"],["l'infirmier (m)","y tá"],["ça te plaît ?","bạn có thích không?"],["y","ở đó (thay nơi chốn, đứng trước động từ)"],["le dentiste","nha sĩ"],["avoir mal aux dents","đau răng"],["la voisine","bà hàng xóm"]]},

{id:"r-gym",b:"t10",topic:"Sức khỏe",kind:"Nội quy",title:"Sport et bien-être : règlement intérieur",
 src:"Édito A1, E : Sport et bien-être (Espace forme et bien-être)",
 gist:"Nội quy phòng gym: an toàn, vệ sinh, yên tĩnh. Luyện il faut / il ne faut pas / il est interdit de.",
 fr:[["","Bienvenue ! Vous avez choisi notre salle de sport. Vous pouvez utiliser nos appareils, faire du sport avec un coach personnel ou… aller au sauna. Nous vous demandons de bien lire le règlement intérieur. Merci !"],["","Pour des raisons de sécurité"],["•","Il faut apprendre à utiliser les appareils. Demandez au professeur comment ils fonctionnent."],["•","Il faut éteindre les appareils après utilisation."],["•","Il ne faut pas laisser d'objets de valeur (smartphone, bijoux, tablette, ordinateur portable…) dans le vestiaire."],["","Pour des raisons d'hygiène"],["•","Il faut apporter sa serviette de bain pour la mettre sur les appareils de sport."],["•","Il faut nettoyer les appareils après utilisation."],["•","Il est interdit de marcher dans la salle de sport avec des chaussures portées dans la rue."],["•","Il est interdit de manger dans la salle de sport."],["•","Pour aller au sauna, il faut porter un maillot de bain."],["•","Avant d'entrer dans le sauna, il faut prendre une douche."],["","Pour la tranquillité de tous"],["•","Ne pas utiliser son téléphone portable."],["•","Il ne faut pas écouter de la musique fort."],["","Apportez votre certificat médical le premier cours."]],
 vi:`Vì lý do an toàn
· Phải học sử dụng thiết bị. Hỏi giáo viên cách chúng hoạt động
· Phải tắt các thiết bị sau khi sử dụng
· Không được để đồ vật có giá trị (điện thoại, máy tính bảng, laptop…) trong phòng thay đồ
Vì lý do vệ sinh
· Phải mang theo khăn tắm để lót lên thiết bị thể thao
· Phải dọn dẹp các thiết bị sau khi sử dụng
· Cấm đi trong phòng tập với giày mang ngoài đường
· Cấm ăn trong phòng tập
· Để vào phòng xông hơi, phải mang đồ bơi
· Trước lối vào phòng xông hơi phải tắm vòi sen
Vì sự yên tĩnh
· Không được sử dụng điện thoại
· Không được nghe nhạc to`,
 qa:[["Quel est le nom de la salle de sport ?","Espace forme et bien-être"],["Ce document donne…","a. les règles à respecter dans la salle de sport"],["Qu'est-ce qui est interdit ? (2 réponses)","b. manger · c. utiliser son téléphone"],["Pour le premier cours, quel document est demandé ?","le certificat médical"],["Au fait !","Pour avoir un certificat médical, il faut aller voir un médecin. Ce document montre votre bonne santé pour faire du sport."],["Il faut + V-inf","cần, phải làm gì (luôn là «il», đứng đầu câu)"],["Il ne faut pas + V-inf","không được làm gì"],["Il est interdit de + V-inf","cấm làm gì"],["Devoir ou il faut ?","a. Il faut dormir 8 heures par nuit. · b. Vous devez aller au marché… · c. Il faut faire du sport… · d. Pour vous inscrire, vous devez avoir un certificat médical. · e. Pour être en bonne santé, il faut manger des fruits et des légumes."]],
 note:"Bài điền devoir: câu b và d là «vous devez» (hiện tại), không phải «deviez».",
 vocab:[["le règlement intérieur","nội quy"],["un coach personnel","huấn luyện viên riêng"],["fonctionner","hoạt động"],["après utilisation","sau khi dùng"],["laisser","để lại"],["des objets de valeur","đồ có giá trị"],["apporter","mang theo"],["nettoyer","lau chùi"],["porter","mặc, mang"],["la tranquillité","sự yên tĩnh"],["le certificat médical","giấy chứng nhận sức khỏe"],["devoir → je dois, tu dois, il doit, nous devons, vous devez, ils doivent","phải"],["un appareil","thiết bị"],["éteindre","tắt"],["le vestiaire","phòng thay đồ"],["une serviette","khăn tắm"],["le sauna","phòng xông hơi"],["un maillot de bain","đồ bơi"],["prendre une douche","tắm vòi sen"],["pour des raisons de sécurité","vì lý do an toàn"],["l'hygiène (f)","vệ sinh"],["le calme","sự yên tĩnh"],["le bien-être","sức khỏe, sự dễ chịu"]]},

{id:"r-manger",b:"t10",topic:"Sức khỏe",kind:"Transcription",title:"Manger sain",
 src:"Édito A1, page 123, F : Manger sain (piste 124)",
 gist:"Sau giờ bơi, Éric và Marc dùng ứng dụng Yuka quét bánh quy và thanh ngũ cốc: cả hai đều nhiều đường, nhiều mỡ. Luyện đồng ý / không đồng ý.",
 fr:[["Éric","Pff ! Je suis fatigué après ce cours de natation ! Et j'ai faim ! Tu veux un biscuit ?"],["Marc","Tu manges des biscuits après le sport ?"],["Éric","Oui… Pourquoi ?"],["Marc","Ben, il y a beaucoup de calories dans les biscuits… Attends, tu vas voir… Je vais scanner le paquet avec Yuka."],["Éric","Yuka, l'application pour connaître la qualité des produits ?"],["Marc","C'est ça."],["Éric","Intéressant cette application !"],["Marc","Regarde Éric ! Ces biscuits sont très gras et très sucrés."],["Éric","Ah oui ! Tu as raison. Et le médecin a été clair, je dois faire attention, je ne dois pas manger de produits gras et sucrés. Et toi, qu'est-ce que tu manges après le sport ?"],["Marc","Deux barres de céréales."],["Éric","Je peux utiliser ton portable ? Je vais scanner les barres de céréales. Ça m'intéresse ! Alors… Est-ce qu'elles sont bonnes pour la santé ?"],["Marc","Oui, c'est sûr !"],["Éric","Eh bien, tu as tort ! Ce produit est très sucré !"],["Marc","Ah bon ? C'est vrai ?"],["Éric","Oui et il est gras aussi."],["Marc","C'est incroyable ! On a beaucoup de surprise avec cette application ! Bon, on doit changer notre manière de manger ! On doit manger sain et faire attention à notre alimentation ! Toi et moi !"],["Éric","Je suis d'accord ! J'installe cette application ce soir ! Elle marche aussi pour les produits très salés ? Parce que le sel, c'est aussi mauvais pour la santé."]],
 vi:`Éric: Phù! Mệt quá sau buổi học bơi! Mà còn đói nữa! Cậu ăn bánh quy không?
Marc: Cậu ăn bánh quy sau khi tập thể thao à?
Éric: Ừ… Sao thế?
Marc: Thì bánh quy nhiều calo lắm… Đợi đã, xem này… Mình quét gói bánh bằng Yuka.
Éric: Yuka, ứng dụng để biết chất lượng sản phẩm à?
Marc: Đúng rồi.
Éric: Ứng dụng hay ghê!
Marc: Nhìn này Éric! Bánh này nhiều mỡ và nhiều đường lắm.
Éric: À đúng! Cậu nói đúng. Bác sĩ cũng nói rõ rồi, mình phải cẩn thận, không được ăn đồ nhiều mỡ và đường. Còn cậu, cậu ăn gì sau khi tập?
Marc: Hai thanh ngũ cốc.
Éric: Cho mình mượn điện thoại nhé? Mình quét thanh ngũ cốc. Mình tò mò quá! Rồi… Nó có tốt cho sức khỏe không?
Marc: Có chứ, chắc chắn!
Éric: Ơ, cậu sai rồi! Cái này nhiều đường lắm!
Marc: Thật á? Thật không?
Éric: Thật, và còn nhiều mỡ nữa.
Marc: Không thể tin được! Ứng dụng này nhiều bất ngờ ghê! Thôi, phải đổi cách ăn thôi! Phải ăn lành mạnh và chú ý chế độ ăn! Cả cậu và mình!
Éric: Đồng ý! Tối nay mình cài ứng dụng này! Nó dùng được cho đồ quá mặn không? Vì muối cũng không tốt cho sức khỏe.`,viRef:1,
 qa:[["Marc et Éric viennent de…","a. faire du sport (un cours de natation)"],["Associez","Éric mange des biscuits. · Marc mange des barres de céréales."],["Est-ce que ces deux produits sont bons pour la santé ?","Non, c'est trop gras et sucré."],["Qu'est-ce qu'Éric et Marc doivent changer ?","Ils doivent changer leur manière de manger."],["Pour exprimer son accord ou son désaccord","Tu as raison. ≠ Tu as tort. · C'est vrai. ≠ C'est faux. · Je suis d'accord (avec toi). · Je ne suis pas d'accord (avec toi)."]],
 vocab:[["avoir faim","đói"],["un biscuit","bánh quy"],["les calories (f)","calo"],["scanner le paquet","quét gói hàng"],["connaître","biết"],["la qualité des produits","chất lượng sản phẩm"],["intéressant(e)","thú vị"],["gras / sucré / salé","nhiều mỡ / ngọt / mặn"],["avoir raison ≠ avoir tort","đúng ≠ sai"],["le médecin a été clair","bác sĩ đã nói rõ"],["faire attention","cẩn thận, chú ý"],["une barre de céréales","thanh ngũ cốc"],["Ça m'intéresse !","Mình quan tâm đấy!"],["incroyable","không thể tin được"],["la manière de manger","cách ăn"],["manger sain","ăn lành mạnh"],["l'alimentation (f)","chế độ ăn"],["installer","cài đặt"],["le sel","muối"]]},

{id:"r-lehman",b:"t10",topic:"Sức khỏe",kind:"Transcription",title:"Bien-être et santé : le docteur Lehman",
 src:"Édito A1, page 126, L'essentiel : compréhension orale (piste 129)",
 gist:"Chương trình «Bien-être et santé» phỏng vấn bác sĩ Lehman: tránh đồ nhiều mỡ, đường, muối; dùng ứng dụng quét sản phẩm; vận động trong sinh hoạt hằng ngày.",
 fr:[["Journaliste","Bonjour à tous et bienvenue dans notre émission Bien-être et santé. Bonjour, docteur Lehman."],["Dr Lehman","Bonjour."],["Journaliste","Une première question, docteur. Est-ce que l'alimentation est importante pour être en forme et en bonne santé ?"],["Dr Lehman","Bien sûr ! Il faut faire attention à son alimentation. Il ne faut pas manger beaucoup de produits gras, sucrés ou salés. C'est mauvais pour la santé."],["Journaliste","Quel conseil vous pouvez donner pour aider les gens à bien manger ?"],["Dr Lehman","Vous pouvez utiliser une application. Il y a des applications pour connaître la qualité des produits. Vous les scannez et vous voyez quels produits sont bons ou mauvais pour la santé."],["Journaliste","Intéressant ! Et avec une alimentation saine, il faut aussi faire du sport, n'est-ce pas ?"],["Dr Lehman","Oui, vous avez raison, mais vous pouvez aussi faire de l'activité physique dans votre quotidien, par exemple marcher, laver votre voiture ou lire !"],["Journaliste","Ah bon ? Lire est une activité physique ?"],["Dr Lehman","Lisez une heure et vous perdez 150 calories."],["Journaliste","Ça m'intéresse ! Merci, docteur pour ces explications et ces conseils. Notre émission se termine mais n'oubliez pas, pour être en bonne santé, mangez sain, faites du sport ou lisez !"]],
 vi:`Nhà báo: Xin chào mọi người và chào mừng đến với chương trình «Sức khỏe và thư thái». Chào bác sĩ Lehman.
Bác sĩ Lehman: Xin chào.
Nhà báo: Câu hỏi đầu tiên, thưa bác sĩ. Chế độ ăn có quan trọng để khỏe khoắn và mạnh khỏe không?
Bác sĩ Lehman: Tất nhiên! Phải chú ý chế độ ăn. Không nên ăn nhiều đồ nhiều mỡ, ngọt hay mặn. Không tốt cho sức khỏe.
Nhà báo: Bác sĩ có lời khuyên gì để giúp mọi người ăn uống tốt hơn?
Bác sĩ Lehman: Mọi người có thể dùng ứng dụng. Có những ứng dụng để biết chất lượng sản phẩm. Bạn quét chúng và thấy sản phẩm nào tốt hay không tốt cho sức khỏe.
Nhà báo: Thú vị! Và ngoài ăn lành mạnh, cũng phải tập thể thao, đúng không ạ?
Bác sĩ Lehman: Đúng vậy, nhưng bạn cũng có thể vận động trong sinh hoạt hằng ngày, ví dụ đi bộ, rửa xe hay đọc sách!
Nhà báo: Thật ạ? Đọc sách là hoạt động thể chất ư?
Bác sĩ Lehman: Đọc một tiếng là bạn tiêu hao 150 calo.
Nhà báo: Hay quá! Cảm ơn bác sĩ vì những giải thích và lời khuyên. Chương trình đến đây là kết thúc, nhưng đừng quên: để khỏe mạnh, hãy ăn lành mạnh, tập thể thao hoặc đọc sách!`,viRef:1,
 qa:[["Quel est le titre de l'émission ?","Bien-être et santé"],["La personne interviewée est…","a. médecin"],["Quels produits ne sont pas bons pour la santé ?","Ce sont les produits gras, sucrés ou salés."],["Ses conseils pour choisir de bons produits","Utiliser une application pour connaître la qualité des produits."],["Activités du quotidien pour perdre des calories","marcher, lire (ou laver sa voiture)"]],
 vocab:[["une émission","chương trình"],["le bien-être","sự thư thái, khỏe khoắn"],["être en forme","khỏe khoắn"],["être en bonne santé","khỏe mạnh"],["c'est mauvais pour la santé","không tốt cho sức khỏe"],["un conseil","lời khuyên"],["aider les gens à + V-inf","giúp mọi người làm gì"],["une alimentation saine","chế độ ăn lành mạnh"],["n'est-ce pas ?","phải không?"],["l'activité physique (f)","vận động thể chất"],["le quotidien","sinh hoạt hằng ngày"],["laver sa voiture","rửa xe"],["perdre des calories","tiêu hao calo"],["se terminer","kết thúc"],["n'oubliez pas","đừng quên"]]},

{id:"r-dentiste",b:"t10",topic:"Sức khỏe",kind:"Transcription",title:"Alicia va chez le dentiste",
 src:"Édito A1, page 120, L'essentiel : compréhension orale (piste 123)",
 gist:"Alicia chào bố để đi khám răng định kỳ. Cô đi xe buýt vì đau đầu gối sau khi trượt tuyết với anh trai, và kể tin vui về Justine.",
 fr:[["Alicia","Bon… Merci papa pour le café, mais je ne peux pas rester, je vais chez le dentiste. J'ai rendez-vous à 15 h 30."],["Son père","Ah… Tu as mal aux dents ?"],["Alicia","Non, c'est pour un contrôle. J'y vais une fois par an !"],["Son père","Et tu y vas comment ? Tu es à pied ou à vélo ?"],["Alicia","J'y vais en bus, j'ai mal au genou."],["Son père","Mais qu'est-ce que tu as fait ?"],["Alicia","Ben, j'ai voulu faire du ski avec Luc et…"],["Son père","Avec ton frère ? Mais enfin Alicia, il a un très bon niveau ! Et tu as pris rendez-vous chez le médecin ?"],["Alicia","Oui… J'y vais demain. J'ai rendez-vous avec un médecin spécialiste du sport. Je suis un peu inquiète, mais c'est un bon médecin."],["Son père","Oh là là ! Skier avec ton frère, mais quelle idée ! Tiens, prends du paracétamol."],["Alicia","Merci. Ah, au fait, j'ai une bonne nouvelle. J'ai parlé avec Justine."],["Son père","Ta cousine ?"],["Alicia","Non, Justine, mon amie ! Elle a eu son examen. Elle est infirmière."],["Son père","Super ! Je suis content pour elle."]],
 vi:`Alicia: Thôi… Cảm ơn bố vì ly cà phê, nhưng con không ở lại được, con đi nha sĩ. Con có hẹn lúc 15 giờ 30.
Bố: À… Con đau răng à?
Alicia: Không, con đi kiểm tra thôi. Mỗi năm con đi một lần!
Bố: Thế con đi bằng gì? Đi bộ hay xe đạp?
Alicia: Con đi xe buýt, con bị đau đầu gối.
Bố: Ơ, con đã làm gì vậy?
Alicia: Thì… con muốn đi trượt tuyết với Luc và…
Bố: Với anh con á? Trời ơi Alicia, nó trượt giỏi lắm mà! Thế con đã hẹn bác sĩ chưa?
Alicia: Rồi… Mai con đi. Con hẹn với một bác sĩ chuyên về thể thao. Con hơi lo, nhưng đó là bác sĩ giỏi.
Bố: Trời ơi! Trượt tuyết với anh trai, ý tưởng gì vậy! Đây, uống paracétamol đi.
Alicia: Con cảm ơn. À, nhân tiện, con có tin vui. Con đã nói chuyện với Justine.
Bố: Em họ con à?
Alicia: Không, Justine bạn con! Bạn ấy đã thi đỗ. Bạn ấy là y tá rồi.
Bố: Tuyệt! Bố mừng cho bạn ấy.`,viRef:1,
 qa:[["Pourquoi Alicia va chez le dentiste ?","Alicia y va pour un contrôle."],["Elle y va en bus parce qu'elle…","c. a mal quand elle marche (j'ai mal au genou)"],["a. Alicia a pris rendez-vous avec un médecin spécialiste du dos.","Faux : un médecin spécialiste du sport"],["b. Le père d'Alicia donne un médicament à sa fille.","Vrai : prends du paracétamol"],["c. Il est inquiet.","Em chọn Vrai. Trong bài, câu «Je suis un peu inquiète» là của Alicia; bố chỉ nói «Oh là là ! … quelle idée !»"],["Quelle est la profession de Justine, l'amie d'Alicia ?","Justine est infirmière."]],
 vocab:[["rester","ở lại"],["avoir rendez-vous à + giờ","có hẹn lúc…"],["avoir mal au genou","đau đầu gối"],["Qu'est-ce que tu as fait ?","Con đã làm gì?"],["j'ai voulu + V-inf","con đã muốn…"],["enfin","trời ạ (cảm thán); cuối cùng"],["le niveau","trình độ"],["un médecin spécialiste du sport","bác sĩ chuyên về thể thao"],["un peu inquiète","hơi lo"],["Quelle idée !","Ý tưởng gì vậy!"],["Tiens, …","Đây, cầm lấy…"],["au fait","nhân tiện"],["une bonne nouvelle","tin vui"],["le cousin / la cousine","anh chị em họ"],["avoir son examen","thi đỗ"]]},

{id:"r-vacances",b:"t11",topic:"Du lịch",kind:"Bài báo",title:"5 idées originales de vacances !",
 src:"Édito A1, A : Qu'est-ce qu'on fait ?",
 gist:"Năm kiểu nghỉ lễ độc đáo: đạp xe, đi van, đổi nhà, wwoofing ở trang trại hữu cơ và micro-aventure gần nhà.",
 fr:[["1","Les vacances à vélo. Vous êtes sportif/sportive ? Pensez aux vacances à vélo. C'est plus écologique que l'avion ou la voiture. La nuit, vous dormez sous une tente dans un camping ou dans une chambre d'hôtes. Mais la météo peut être un problème."],["2","Voyager en van. Vous détestez organiser vos vacances ? Vous aimez être indépendant(e) ? Avec un van, vous avez le transport et l'hébergement. Vous pouvez aller à la mer ou à la montagne. C'est très pratique !"],["3","L'échange de maisons ou d'appartements. Vous voulez partir en vacances avec votre famille ? Vous pouvez échanger votre maison ou votre appartement. Vous vivez dans le logement d'une autre famille et cette famille vit chez vous. Ces logements sont aussi confortables que des locations, mais ils sont gratuits !"],["4","Le wwoofing. Vous aimez la campagne et vous n'avez pas beaucoup d'argent ? Avec le wwoofing, vous travaillez quatre heures par jour dans une ferme biologique et vous y dormez et mangez gratuitement. C'est possible de « wwoofer » dans beaucoup de pays !"],["5","La micro-aventure. Vous êtes courageux/courageuse et vous adorez l'aventure ? Choisissez la micro-aventure et faites une expérience différente près de chez vous. Sport extrême, nuit dans un igloo : vivez quelques heures extraordinaires !"]],
 vi:`1. Du lịch bằng xe đạp. Bạn thích thể thao? Hãy nghĩ đến kỳ nghỉ bằng xe đạp. Nó thân thiện với môi trường hơn máy bay hay ô tô. Ban đêm, bạn ngủ trong lều ở khu cắm trại hoặc ở nhà nghỉ homestay. Nhưng thời tiết có thể là một vấn đề.
2. Đi du lịch bằng xe van. Bạn ghét lên kế hoạch cho kỳ nghỉ? Bạn thích tự do? Với xe van, bạn có cả phương tiện lẫn chỗ ở. Bạn có thể ra biển hay lên núi. Rất tiện!
3. Đổi nhà hoặc căn hộ. Bạn muốn đi nghỉ cùng gia đình? Bạn có thể đổi nhà hoặc căn hộ của mình. Bạn sống trong nhà của một gia đình khác và gia đình đó sống ở nhà bạn. Những chỗ ở này cũng thoải mái như nhà thuê, mà lại miễn phí!
4. Wwoofing. Bạn thích nông thôn và không có nhiều tiền? Với wwoofing, bạn làm việc bốn tiếng mỗi ngày ở một trang trại hữu cơ và được ngủ, ăn ở đó miễn phí. Có thể «wwoof» ở nhiều nước!
5. Micro-aventure (phiêu lưu ngắn). Bạn dũng cảm và mê phiêu lưu? Hãy chọn micro-aventure và trải nghiệm điều khác lạ ngay gần nhà. Thể thao mạo hiểm, một đêm trong lều tuyết: hãy sống vài giờ phi thường!`,viRef:1,
 qa:[["a. J'aime la campagne et je n'ai pas beaucoup d'argent.","4. le wwoofing"],["b. Je suis sportif/sportive et je n'ai pas de voiture.","1. les vacances à vélo"],["c. J'ai un appartement à Paris et je veux aller en vacances à la mer.","3. l'échange de maisons ou d'appartements"],["d. J'aime vivre des moments exceptionnels.","5. la micro-aventure"],["e. J'aime la mer et la montagne et je veux être libre en vacances.","2. voyager en van"],["Le transport","le vélo, la voiture, le van, l'avion"],["L'hébergement","la ferme, la tente, la chambre d'hôtes, la location, le camping"]],
 vocab:[["penser à","nghĩ đến"],["écologique","thân thiện môi trường"],["une tente","lều"],["un camping","khu cắm trại"],["une chambre d'hôtes","nhà nghỉ kiểu homestay"],["la météo","thời tiết"],["organiser","lên kế hoạch"],["indépendant(e)","tự do, độc lập"],["l'hébergement (m)","chỗ ở"],["échanger","trao đổi"],["le logement","chỗ ở, nhà"],["une location","nhà thuê"],["aussi … que","… bằng …"],["gratuit(e) / gratuitement","miễn phí"],["la campagne","nông thôn"],["une ferme biologique","trang trại hữu cơ"],["la micro-aventure","chuyến phiêu lưu ngắn gần nhà"],["extrême","mạo hiểm"],["un igloo","lều tuyết"],["extraordinaire","phi thường"]]},

{id:"r-hotel",b:"t11",topic:"Du lịch",kind:"Transcription",title:"Hôtel Atlantique, j'écoute !",
 src:"Édito A1, B : Hôtel Atlantique, j'écoute ! (Biarritz)",
 gist:"Một du khách gọi điện đặt phòng gia đình ở khách sạn Atlantique (Biarritz): ngày, giá phòng, bữa sáng, thú cưng, bãi đỗ xe, hoạt động. Luyện câu so sánh.",
 fr:[["Réception","Hôtel Atlantique, j'écoute !"],["Touriste","Bonjour, madame. Je voudrais réserver une chambre dans votre hôtel pour les vacances."],["Réception","Oui, bien sûr ! À quelles dates ?"],["Touriste","Du 18 au 23 août."],["Réception","Je regarde… Alors, pour une arrivée le 18 août et un départ le 23, oui, nous avons encore des chambres. C'est pour combien de personnes ?"],["Touriste","Nous sommes deux adultes, un enfant et un bébé."],["Réception","Vous souhaitez une chambre familiale ? C'est une chambre avec un lit double et deux lits simples. Mais on peut aussi mettre un lit bébé."],["Touriste","Oui, c'est parfait."],["Réception","Vous voulez une chambre avec vue sur la mer ou une chambre avec vue sur rue ?"],["Touriste","Combien elles coûtent ?"],["Réception","Les chambres avec vue sur la mer sont à 170 euros la nuit, et les chambres avec vue sur rue sont à 140 euros la nuit."],["Touriste","Je vais prendre une chambre avec vue sur rue, elles sont moins chères que les chambres avec vue sur la mer. Le petit déjeuner est compris ?"],["Réception","Non, c'est 7,50 euros par jour et par personne."],["Touriste","D'accord. Nous avons un petit chien. Les animaux sont acceptés, je crois ?"],["Réception","Oui, les petits animaux."],["Touriste","Et il y a un parking privé ?"],["Réception","Non, mais il y a un parking public à côté de l'hôtel."],["Touriste","Et pour les activités ? Je ne connais pas la région, qu'est-ce qu'on peut faire ?"],["Réception","Beaucoup de choses ! Il y a des villages traditionnels à visiter. La mer est à 10 minutes à pied. Vous pouvez bronzer. Vous pouvez vous baigner. Vous pouvez aussi faire du sport : de la randonnée dans les montagnes ou du surf. Et il y a beaucoup de restaurants pour goûter la cuisine locale !"],["Touriste","Ah oui ? Et quels restaurants ?"],["Réception","Il y a par exemple « Le Bistrot de la mer » et « Chez Albert » mais la cuisine est meilleure au « Bistrot de la mer » que « Chez Albert »."],["Touriste","D'accord, alors je réserve une chambre."],["Réception","À quel nom s'il vous plaît ?"],["Touriste","Jérôme Cassotti. C - A - S - S - O - T - T - I"],["Réception","C'est noté ! Bonne journée, monsieur !"]],
 vi:`Lễ tân: Khách sạn Atlantique xin nghe!
Du khách: Chào chị. Tôi muốn đặt một phòng ở khách sạn cho kỳ nghỉ.
Lễ tân: Vâng, tất nhiên! Anh muốn ngày nào ạ?
Du khách: Từ 18 đến 23 tháng 8.
Lễ tân: Để tôi xem… Đến ngày 18 tháng 8 và đi ngày 23, vâng, chúng tôi vẫn còn phòng. Cho bao nhiêu người ạ?
Du khách: Chúng tôi có hai người lớn, một trẻ em và một em bé.
Lễ tân: Anh muốn phòng gia đình không? Đó là phòng có một giường đôi và hai giường đơn. Chúng tôi cũng có thể kê thêm giường em bé.
Du khách: Vâng, vậy là hoàn hảo.
Lễ tân: Anh muốn phòng nhìn ra biển hay phòng nhìn ra phố?
Du khách: Giá bao nhiêu ạ?
Lễ tân: Phòng nhìn ra biển 170 euro một đêm, phòng nhìn ra phố 140 euro một đêm.
Du khách: Tôi lấy phòng nhìn ra phố, rẻ hơn phòng nhìn ra biển. Có bao gồm bữa sáng không?
Lễ tân: Không, 7,50 euro mỗi ngày mỗi người.
Du khách: Được. Chúng tôi có một con chó nhỏ. Khách sạn nhận thú cưng phải không?
Lễ tân: Vâng, thú cưng nhỏ thì được.
Du khách: Có bãi đỗ xe riêng không?
Lễ tân: Không, nhưng có bãi đỗ xe công cộng cạnh khách sạn.
Du khách: Còn hoạt động thì sao? Tôi không biết vùng này, có thể làm gì?
Lễ tân: Nhiều lắm! Có những ngôi làng truyền thống để tham quan. Biển cách 10 phút đi bộ. Anh có thể tắm nắng, tắm biển. Anh cũng có thể chơi thể thao: leo núi hay lướt sóng. Và có nhiều nhà hàng để thưởng thức ẩm thực địa phương!
Du khách: Vậy à? Nhà hàng nào ạ?
Lễ tân: Ví dụ có «Le Bistrot de la mer» và «Chez Albert», nhưng đồ ăn ở «Bistrot de la mer» ngon hơn «Chez Albert».
Du khách: Được, vậy tôi đặt một phòng.
Lễ tân: Đặt tên ai ạ?
Du khách: Jérôme Cassotti. C-A-S-S-O-T-T-I
Lễ tân: Tôi ghi rồi! Chúc anh một ngày tốt lành!`,viRef:1,
 qa:[["Le client réserve une chambre d'hôtel…","a. pour les vacances"],["Pourquoi le client préfère une chambre avec vue sur rue ?","Une chambre avec vue sur rue est moins chère qu'une chambre avec vue sur la mer."],["a. Le petit déjeuner coûte 6,50 € par jour.","Faux : 7,50 €"],["b. Les petits animaux sont acceptés.","Vrai"],["c. Il y a un parking privé.","Faux : un parking public à côté de l'hôtel"],["À la mer ou à la montagne ?","à la mer : bronzer et se baigner · à la montagne : faire de la randonnée"],["Pour réserver une chambre d'hôtel","Je voudrais réserver une chambre (familiale / simple / double). · Le petit déjeuner est compris ? · Les animaux sont acceptés ? · Il y a un parking ?"],["Mail à compléter","Je voudrais réserver une chambre double dans votre hôtel pour une arrivée le 13 mai et un départ le 16 mai. Est-ce qu'il y a un parking pour les voitures ? Est-ce que le petit déjeuner est compris ?"],["So sánh (plus / aussi / moins + adj + que)","L'avion est plus rapide que le train. · Le camping est moins cher que l'hôtel. · que → qu' trước nguyên âm: moins chère qu'une chambre… · que + moi, toi, lui, elle, nous, vous, eux, elles"],["Biến đổi đặc biệt","plus + bon = meilleur · plus + mauvais = pire. La cuisine est meilleure au « Bistrot de la mer »."]],
 vocab:[["réserver","đặt trước"],["À quelles dates ?","Vào những ngày nào?"],["du 18 au 23 août","từ 18 đến 23 tháng 8"],["une arrivée ≠ un départ","ngày đến ≠ ngày đi"],["souhaiter","muốn (lịch sự)"],["une chambre familiale / simple / double","phòng gia đình / đơn / đôi"],["un lit double / un lit simple","giường đôi / giường đơn"],["la vue sur la mer / sur rue","nhìn ra biển / ra phố"],["la nuit","một đêm"],["compris(e)","bao gồm"],["par jour et par personne","mỗi ngày mỗi người"],["accepter","chấp nhận"],["un parking privé / public","bãi đỗ xe riêng / công cộng"],["connaître + N","biết, quen (nơi, người)"],["savoir + V-inf / mệnh đề","biết (làm gì, điều gì)"],["la région","vùng"],["bronzer","tắm nắng"],["se baigner","tắm biển"],["la randonnée","đi bộ đường dài"],["goûter","nếm, thưởng thức"],["la cuisine locale","ẩm thực địa phương"],["meilleur(e) / pire","tốt hơn / tệ hơn"],["À quel nom ?","Đặt tên ai?"],["C'est noté !","Đã ghi lại!"]]},

{id:"r-aeroport",b:"t11",topic:"Du lịch",kind:"Transcription",title:"À l'aéroport",
 src:"Édito A1, page 132, C : À l'aéroport (piste 131)",
 gist:"Marina và Loïc tình cờ gặp nhau ở sân bay: Marina về từ New Zealand, Loïc về từ Đan Mạch. Chú ý giới từ trước tên nước: en, de, du, des.",
 fr:[["Loïc","Tiens ! Salut Marina ! Qu'est-ce que tu fais à l'aéroport ?"],["Marina","Je rentre de vacances !"],["Loïc","Tu arrives d'où ?"],["Marina","J'arrive de Nouvelle-Zélande."],["Loïc","Génial ! Qu'est-ce que tu as fait ?"],["Marina","Beaucoup de choses ! J'ai fait de la randonnée. J'ai visité des villes et des musées. J'ai vu des amis."],["Loïc","Tu as des amis en Nouvelle-Zélande ?"],["Marina","Oui, Yvonne et Nathan. Yvonne vient d'Irlande et Nathan vient des États-Unis. Mais ils habitent en Nouvelle-Zélande, dans l'île du Sud, dans un petit village à la campagne."],["Loïc","Tu as aimé ?"],["Marina","Oui, j'ai adoré. C'est vraiment un pays génial. C'est magnifique, les gens sont très gentils et on mange bien."],["Loïc","Tu as pris des photos ?"],["Marina","Oui, beaucoup. Et toi, qu'est-ce que tu fais à l'aéroport ?"],["Loïc","Je reviens du Danemark, de Copenhague."],["Marina","Je ne connais pas Copenhague."],["Loïc","C'est très sympa et très animé. Il y a beaucoup de cafés et de restaurants. Tu dois y aller !"],["Marina","Ah oui, mais pas aujourd'hui ! J'ai fait 25 heures d'avion et je suis fatiguée. Je vais rentrer chez moi."],["Loïc","Ok, à la prochaine !"]],
 vi:`Loïc: Ơ kìa! Chào Marina! Cậu làm gì ở sân bay thế?
Marina: Mình đi nghỉ về!
Loïc: Cậu về từ đâu?
Marina: Mình về từ New Zealand.
Loïc: Tuyệt! Cậu đã làm gì?
Marina: Nhiều thứ lắm! Mình đi bộ đường dài. Mình tham quan các thành phố và bảo tàng. Mình gặp bạn bè.
Loïc: Cậu có bạn ở New Zealand à?
Marina: Ừ, Yvonne và Nathan. Yvonne người Ireland còn Nathan người Mỹ. Nhưng họ sống ở New Zealand, ở đảo Nam, trong một ngôi làng nhỏ ở nông thôn.
Loïc: Cậu có thích không?
Marina: Có, mình mê lắm. Đúng là một đất nước tuyệt vời. Đẹp tuyệt, người dân rất tử tế và đồ ăn ngon.
Loïc: Cậu có chụp ảnh không?
Marina: Có, nhiều lắm. Còn cậu, cậu làm gì ở sân bay?
Loïc: Mình về từ Đan Mạch, từ Copenhagen.
Marina: Mình chưa biết Copenhagen.
Loïc: Dễ thương và sôi động lắm. Có nhiều quán cà phê và nhà hàng. Cậu phải đến đó!
Marina: Ừ, nhưng không phải hôm nay! Mình bay 25 tiếng và mệt lắm. Mình về nhà đây.
Loïc: Ok, hẹn lần sau!`,viRef:1,
 qa:[["De quoi parlent Marina et Loïc ?","de leurs vacances"],["Qui arrive de Nouvelle-Zélande ? Qui revient du Danemark ?","Marina arrive de Nouvelle-Zélande. Loïc revient du Danemark."],["a. Yvonne et Nathan sont des amis de Marina.","Vrai"],["b. Ils viennent d'Irlande.","Faux : Yvonne vient d'Irlande, Nathan vient des États-Unis."],["c. Ils habitent dans l'île du nord de la Nouvelle-Zélande.","Faux : dans l'île du Sud"],["Pourquoi ils ont aimé leur lieu de vacances ?","Marina : c'est magnifique, les gens sont très gentils et on mange bien. · Loïc : Copenhague, c'est très sympa et très animé."],["Giới từ trước tên nước","en + nước giống cái: en Nouvelle-Zélande · de / d' + nước giống cái: de Nouvelle-Zélande, d'Irlande · du + nước giống đực: du Danemark · des + nước số nhiều: des États-Unis"],["Pour décrire une ville, un pays","C'est un pays génial ! · C'est magnifique ! · Les gens sont gentils. · C'est sympa et animé."]],
 vocab:[["Tiens !","Ơ kìa!"],["l'aéroport (m)","sân bay"],["rentrer de vacances","đi nghỉ về"],["Tu arrives d'où ?","Bạn về từ đâu?"],["faire de la randonnée","đi bộ đường dài"],["venir de + nơi chốn","đến từ"],["l'île (f)","hòn đảo"],["le Sud / le Nord","phía nam / phía bắc"],["un village à la campagne","làng quê"],["vraiment","thật sự"],["gentil(le)","tử tế"],["prendre des photos","chụp ảnh"],["revenir de","trở về từ"],["animé(e)","sôi động"],["Tu dois y aller !","Bạn phải đến đó!"],["faire 25 heures d'avion","bay 25 tiếng"],["À la prochaine !","Hẹn lần sau!"]],
 note:"Câu 3 em viết «Loïc reviens»; với il/elle phải là «Loïc revient»."},

{id:"r-retour",b:"t11",topic:"Du lịch",kind:"Transcription",title:"Retour de vacances",
 src:"Édito A1, page 137, F : Retour de vacances (piste 137)",
 gist:"Laurence vừa đi Martinique về (biển, lặn), Damien kể kỳ nghỉ ở trang trại của anh họ bên Thụy Sĩ. Phân biệt passé composé với être và avoir.",
 fr:[["Damien","Allô, Laurence, c'est Damien. Tu vas bien ?"],["Laurence","Salut Damien ! Oui, très bien et toi ?"],["Damien","Très bien, merci. Tu es rentrée de Martinique ?"],["Laurence","Oui, hier."],["Damien","Alors… Raconte !"],["Laurence","C'est magnifique ! Les plages sont superbes et il y a beaucoup de plantes et de fleurs."],["Damien","Tu as fait de la plongée ?"],["Laurence","Oui avec Éva, ma copine martiniquaise. Elle connaît des lieux incroyables pour la plongée. Nous sommes allées dans le sud de l'île et nous avons vu des poissons rouges, jaunes, bleus, blancs."],["Damien","Génial !"],["Laurence","Et toi, qu'est-ce que tu as fait finalement ? Qu'est-ce que vous avez décidé, ta femme et toi ?"],["Damien","Nous sommes allés chez mon cousin, à la campagne."],["Laurence","Il habite où ?"],["Damien","En Suisse. Il habite dans une ferme à 50 kilomètres de Lausanne."],["Laurence","Dans une ferme ? Il a des animaux ?"],["Damien","Oui, des vaches. Mais aussi deux chats, un chien, des lapins et des poules ! Les enfants ont adoré !"],["Laurence","Et toi, tu as aimé ?"],["Damien","Moi, tu sais, j'aime bien la campagne. J'adore entendre les petits oiseaux le matin, mais je préfère les vacances à la mer."],["Laurence","Ah ? Tu n'as pas aimé la vie à la ferme ?"],["Damien","Si, c'est bien, mais j'aime mieux bronzer et nager."],["Laurence","Damien, je suis désolée, je dois partir maintenant. J'ai un rendez-vous. On déjeune ensemble cette semaine pour finir cette conversation ?"],["Damien","Avec plaisir ! Jeudi midi ?"],["Laurence","Parfait, à jeudi !"]],
 vi:`Damien: Alô, Laurence, Damien đây. Cậu khỏe không?
Laurence: Chào Damien! Khỏe lắm, còn cậu?
Damien: Khỏe, cảm ơn. Cậu đi Martinique về rồi à?
Laurence: Ừ, hôm qua.
Damien: Rồi… Kể đi!
Laurence: Đẹp tuyệt! Bãi biển đẹp mê và có nhiều cây cối, hoa lá.
Damien: Cậu có đi lặn không?
Laurence: Có, với Éva, bạn mình người Martinique. Cô ấy biết những chỗ lặn không thể tin được. Bọn mình đi xuống phía nam đảo và thấy cá đỏ, vàng, xanh, trắng.
Damien: Tuyệt!
Laurence: Còn cậu, cuối cùng cậu đã làm gì? Vợ chồng cậu quyết định thế nào?
Damien: Bọn mình về nhà anh họ mình, ở nông thôn.
Laurence: Anh ấy sống ở đâu?
Damien: Ở Thụy Sĩ. Anh ấy sống ở một trang trại cách Lausanne 50 km.
Laurence: Trang trại á? Có nuôi con gì không?
Damien: Có, bò. Còn có hai con mèo, một con chó, thỏ và gà mái! Bọn trẻ mê lắm!
Laurence: Còn cậu, cậu có thích không?
Damien: Mình thì cậu biết đấy, mình khá thích nông thôn. Mình mê nghe chim hót buổi sáng, nhưng mình thích đi biển hơn.
Laurence: Ơ? Cậu không thích cuộc sống ở trang trại à?
Damien: Có chứ, cũng hay, nhưng mình thích tắm nắng và bơi hơn.
Laurence: Damien, xin lỗi nhé, giờ mình phải đi. Mình có hẹn. Tuần này mình ăn trưa với nhau để nói tiếp nhé?
Damien: Sẵn lòng! Trưa thứ Năm nhé?
Laurence: Tuyệt, hẹn thứ Năm!`,viRef:1,
 qa:[["a. Laurence est partie en vacances…","à la plage, en Martinique"],["b. Damien est parti en vacances…","dans une ferme, en Suisse"],["Quand Laurence est rentrée de vacances ?","hier"],["Pourquoi elle aime les paysages de la Martinique ?","Parce que les plages sont superbes et il y a beaucoup de plantes et de fleurs."],["Damien préfère la mer ou la campagne ?","Damien préfère la mer."],["Animaux qui ne sont pas de la ferme","le poisson, l'oiseau"],["Passé composé với être","tu es rentrée, nous sommes allées, nous sommes allés"],["Passé composé với avoir","tu as fait, nous avons vu, vous avez décidé, les enfants ont adoré, tu as aimé, tu n'as pas aimé"],["Pour exprimer la préférence","Je préfère les vacances à la mer. / Je préfère la mer. · J'aime mieux bronzer et nager."],["Au fait !","La Martinique est une région française située dans les Caraïbes."]],
 vocab:[["être rentré(e) de","đã trở về từ"],["Raconte !","Kể đi!"],["superbe","đẹp tuyệt"],["les plantes et les fleurs","cây cối và hoa"],["faire de la plongée","lặn biển"],["martiniquais(e)","người Martinique"],["un lieu incroyable","nơi không thể tin được"],["les poissons (m)","cá"],["finalement","cuối cùng"],["décider","quyết định"],["le cousin","anh họ"],["une ferme","trang trại"],["à 50 kilomètres de","cách 50 km"],["une vache","bò"],["un lapin","thỏ"],["une poule","gà mái"],["entendre les oiseaux","nghe chim hót"],["préférer / aimer mieux","thích hơn"],["nager","bơi"],["je suis désolé(e)","tôi xin lỗi"],["déjeuner ensemble","ăn trưa cùng nhau"],["Avec plaisir !","Sẵn lòng!"]]},

{id:"r-ambassadeurs",b:"b12",topic:"Học tập & công việc",kind:"Bài báo",title:"Rencontrez les étudiants ambassadeurs !",
 src:"Édito A1, A : Rencontrez les étudiants ambassadeurs !",
 gist:"Noam và Leslie là đại sứ sinh viên: lắng nghe, trả lời câu hỏi và giúp học sinh chọn ngành.",
 fr:[["","Vous allez commencer des études supérieures et vous hésitez entre plusieurs formations ? Contactez les étudiants ambassadeurs. Ils sont là pour vous !"],["","Noam et Leslie font des études différentes. Noam étudie à Toulouse et Leslie étudie à Montpellier. Ils sont tous les deux étudiants ambassadeurs de leur université. Leur mission ? Ils vous écoutent et répondent à vos questions. Ils vous informent et vous aident à choisir votre formation."],["","« Les futurs étudiants nous interrogent sur beaucoup de sujets. Quels métiers on peut faire après ces études ? Combien il y a d'heures de cours par semaine ? Comment est le restaurant universitaire ? Et nous avons souvent la réponse parce que nous sommes étudiants. » explique Noam, étudiant ambassadeur en master d'économie à l'université Toulouse 1 Capitole."],["","« Pour choisir mes études, j'ai discuté avec beaucoup d'étudiants de sciences, de mathématiques et d'informatique. Nous avons parlé des cours et de l'université. C'était très intéressant. Maintenant, je fais la même chose avec les futurs étudiants ! » raconte Leslie, étudiante en troisième année de licence de mathématiques à Montpellier."],["","Pour contacter les étudiants ambassadeurs, allez sur Parcoursup ou demandez au secrétariat de votre future université."]],
 vi:`Bạn sẽ bắt đầu học đại học và bạn do dự giữa nhiều khoá đào tạo? Liên hệ các đại sứ sinh viên. Họ ở đó vì bạn.
Noam và Leslie học ngành khác nhau. Noam học tại Toulouse và Leslie học tại Montpellier. Họ là 2 đại sứ sinh viên của trường đại học của họ. Sứ mệnh của họ? Họ lắng nghe bạn và trả lời những câu hỏi của bạn. Họ cũng cung cấp thông tin cho bạn và giúp bạn chọn chương trình đào tạo.
"Những sinh viên tương lai hỏi chúng tôi nhiều chủ đề. Ngành nào chúng tôi có thể làm sau khi học? Bao nhiêu giờ học trong tuần? Nhà ăn của trường thì như nào? Và chúng tôi thường có câu trả lời bởi vì chúng tôi là sinh viên." Noam, đại sứ sinh viên ngành kinh tế tại Đại học Toulouse 1 Capitole, giải thích.
"Để chọn ngành học, mình đã thảo luận với nhiều sinh viên ngành khoa học, toán học và công nghệ thông tin. Chúng tôi đã nói về bài học và trường đại học. Thật thú vị. Bây giờ, tôi làm điều tương tự với những học sinh tương lai." Leslie, sinh viên năm 3 cử nhân toán học tại Montpellier, kể lại.
Để liên hệ những đại sứ sinh viên, hãy truy cập Parcoursup hoặc hỏi văn phòng của trường tương lai của bạn.`,
 qa:[["Associez","Cet article s'adresse à des futurs étudiants. · Noam et Leslie sont des étudiants ambassadeurs."],["Quelle est la mission des étudiants ambassadeurs ?","Ils écoutent et répondent à vos questions. Ils vous informent et vous aident à choisir votre formation."],["Quelles questions les futurs étudiants peuvent poser ?","Quels métiers on peut faire après ces études ? Combien il y a d'heures de cours par semaine ? Comment est le restaurant universitaire ?"],["Comment contacter les étudiants ambassadeurs ?","Allez sur Parcoursup ou demandez au secrétariat de votre future université."],["Les quatre disciplines","l'économie, les sciences, les mathématiques, l'informatique"],["Au fait !","En France et dans des pays européens, il y a 3 diplômes universitaires : la licence (3 ans d'études), le master (5 ans d'études) et le doctorat (8 ans d'études)."]],
 vocab:[["les études supérieures","giáo dục đại học"],["(ne pas) hésiter","(đừng) do dự"],["une formation","khóa đào tạo"],["aider quelqu'un à + V-inf","giúp ai làm gì"],["répondre à quelqu'un","trả lời ai"],["informer quelqu'un","cung cấp thông tin cho ai"],["s'informer","tự tìm hiểu"],["futur(e)","tương lai"],["interroger quelqu'un sur quelque chose","hỏi ai về điều gì"],["parler de","nói về"],["raconter","kể lại"],["allez sur…","hãy vào trang…"],["le restaurant universitaire","nhà ăn trường"],["la licence","bằng cử nhân"],["le secrétariat","văn phòng (khoa, trường)"]],
 note:"Parcoursup: nền tảng đăng ký vào đại học ở Pháp. Viết đúng: répondre à, raconter, aident."},

{id:"r-karim",b:"b12",topic:"Học tập & công việc",kind:"Transcription",title:"Visite de l'université",
 src:"Édito A1, page 145, B : Visite de l'université (piste 144)",
 gist:"Mila muốn đăng ký học luật, gặp Karim (đại sứ sinh viên năm 4) để hỏi về chương trình, bài tập, nhà ăn, chỗ ở.",
 fr:[["Karim","Oui ? Bonjour !"],["Mila","Bonjour ! Tu es bien Karim, étudiant ambassadeur ?"],["Karim","Oui, entre. Tu es Sarah, étudiante en économie ?"],["Mila","Non, moi c'est Mila. Je viens parce que je vais m'inscrire dans cette université pour commencer mes études en septembre. Le droit m'intéresse mais j'hésite… C'est compliqué !"],["Karim","Ah bah, je te comprends. C'est pas facile. J'ai hésité moi aussi entre les langues, les lettres et le droit. Finalement, j'ai choisi le droit. Je vais essayer de répondre à tes questions."],["Mila","Ah super, tu étudies le droit ! Tu es en quelle année ?"],["Karim","Je suis en quatrième année. J'ai eu ma licence l'année dernière et maintenant je suis en master."],["Mila","Comment sont les cours ? Ils sont intéressants ? Et les enseignants ?"],["Karim","Oui ! Les cours et les profs sont excellents. On apprend de nouvelles choses tous les jours."],["Mila","Il y a beaucoup de travail à faire à la maison ?"],["Karim","Oui. Deux ou trois heures par jour. C'est important pour avoir de bonnes notes."],["Mila","Et comment est l'université ?"],["Karim","Elle est agréable. J'organise une visite de l'université à 16 heures. On se retrouve ici et on va visiter les salles de cours, les amphis, la bibliothèque. On va aussi passer devant le restaurant universitaire. Ça t'intéresse ?"],["Mila","Oui, super ! Tu as parlé d'un resto U, il est bien ?"],["Karim","Il est pas mal. On y mange bien et ce n'est pas cher."],["Mila","Et tu as un logement étudiant ?"],["Karim","En première année, j'ai pris une chambre sur le campus. C'était petit mais c'était bien. J'ai rencontré beaucoup d'étudiants. Maintenant, j'habite dans un studio au centre-ville. C'est plus cher mais c'est plus grand !"],["Mila","D'accord, je te remercie pour tes réponses. Je reviens à 16 heures pour la visite !"]],
 vi:`K: Chào
M: Xin chào buổi sáng, bạn có phải là Karim, đại sứ sinh viên?
K: Đúng rồi, mời vào. Bạn là Sarah à, sinh viên ngành kinh tế?
M: Không, mình là Mila. Tui tới vì tui sẽ đăng ký học tại trường này để bắt đầu học vào tháng 9. Ngành luật tui yêu nhưng tui do dự… thật là phức tạp
K: Tôi hiểu bạn. Nó không hề dễ. Tôi cũng đã do dự giữa ngành ngôn ngữ, văn học và ngành luật. Cuối cùng, tôi đã chọn ngành luật. Tôi sẽ thử trả lời những câu hỏi của bạn
M: Tuyệt! Bạn năm mấy rồi?
K: Tui năm 4. Tui đã có bằng cử nhân năm ngoái và bây giờ tui học thạc sĩ
M: Thế chương trình học như nào? Thú vị không? Và giảng viên?
K: Có, chương trình và giảng viên rất ổn. Chúng tôi học nhiều điều mới mỗi ngày
M: Có nhiều bài tập về nhà không?
K: Có. 2 hoặc 3 tiếng mỗi ngày. Nó quan trọng để có điểm tốt
M: Trường thế nào?
K: Thoải mái. Tui tổ chức chuyến tham quan trường lúc 16h. Chúng ta gặp nhau ở đây và tham quan các lớp học, giảng đường, thư viện. Chúng ta cũng đi qua nhà ăn của trường. Bạn có hứng thú không?
M: Tuyệt! Bạn đã nói nhà ăn, nó có ổn không?
K: Không tệ. Ăn ở đây không đắt
M: Và có chỗ ở cho sinh viên không?
K: Năm nhất, tui thuê một phòng trong khuôn viên trường. Nó nhỏ nhưng ổn. Tui đã gặp nhiều sinh viên. Hiện tại, tui sống ở căn hộ studio ở trung tâm thành phố. Nó đắt nhưng nó to
M: Ok, cảm ơn bạn vì những câu trả lời nhé. Tui sẽ tới lúc 16h để tham quan`,
 qa:[["Qui sont Karim et Mila ?","Karim est étudiant ambassadeur. Mila est une future étudiante : elle va s'inscrire en septembre."],["Karim étudie le droit, les lettres ou les langues ? Il est en quelle année ?","Karim étudie le droit. Il est en quatrième année (en master)."],["Qu'est-ce qu'il pense de ses cours et de ses professeurs ?","Les cours et les profs sont excellents."],["Qu'est-ce que Karim et Mila vont faire à 16 heures ?","Ils vont faire une visite de l'université."],["Les bâtiments","la bibliothèque, le restaurant universitaire (resto U), le logement étudiant, l'amphithéâtre (amphi)"],["Pour parler de ses études et de son université","J'étudie le droit. · Je suis étudiant(e) en licence / master d'économie. · Je suis en quatrième année. · J'ai eu ma licence l'année dernière. · Les cours sont excellents. · L'université / La bibliothèque est agréable. · Le resto U n'est pas cher."]],
 note:"Viết đúng: une visite de l'université (không phải «universaire»), s'inscrire.",
 vocab:[["s'inscrire","đăng ký học"],["le droit","ngành luật"],["compliqué(e)","phức tạp"],["hésiter entre … et …","do dự giữa … và …"],["finalement","cuối cùng"],["la quatrième année","năm thứ tư"],["le master","thạc sĩ"],["les devoirs (m)","bài tập về nhà"],["les bonnes notes","điểm tốt"],["l'amphithéâtre (m)","giảng đường"],["la bibliothèque","thư viện"],["un logement étudiant","chỗ ở sinh viên"],["la résidence universitaire","ký túc xá"],["retrouver","gặp lại"]]},

{id:"r-cesure",b:"b12",topic:"Học tập & công việc",kind:"Transcription",title:"L'année de césure",
 src:"Édito A1, page 146, C : L'année de césure (piste 145)",
 gist:"MC phỏng vấn Lucie (sinh viên thương mại) về năm bảo lưu: làm gì, bao lâu, xin thế nào, và dự định tương lai.",
 fr:[["L'animateur","Aujourd'hui, sur Radio Campus, nous sommes avec Lucie, étudiante en commerce, pour parler de l'année de césure. Bonjour Lucie, l'année de césure, qu'est-ce que c'est ?"],["Lucie","Eh bien, c'est une pause pendant les études pour faire de nouvelles choses."],["L'animateur","Quelles nouvelles choses ? Un voyage par exemple ?"],["Lucie","Oui, un voyage ou une formation, il y a beaucoup de possibilités. On peut aussi faire un stage dans une entreprise, en France ou à l'étranger, ou partir dans un autre pays pour apprendre une nouvelle langue."],["L'animateur","Et la césure dure longtemps ?"],["Lucie","Six ou douze mois, on choisit."],["L'animateur","Lucie, comment vous avez fait pour demander une année de césure ?"],["Lucie","J'ai écrit une lettre au président de mon université pour expliquer mon projet et il a accepté."],["L'animateur","À quel moment des études on peut faire cette pause ?"],["Lucie","Souvent, les étudiants la font entre la licence et le master."],["L'animateur","Et pendant cette période, vous gardez les avantages d'un étudiant, pour le logement par exemple ?"],["Lucie","Oui, nous avons toujours le statut étudiant."],["L'animateur","D'accord. Et vous, Lucie ? Qu'est-ce que vous avez fait pendant votre année de césure ?"],["Lucie","J'aime être avec des enfants, j'ai travaillé dans une école en Afrique, au Burkina Faso. J'ai appris beaucoup de choses. Je suis plus patiente, par exemple !"],["L'animateur","Et quels sont vos projets, maintenant ?"],["Lucie","Je dois finir mon master. J'espère que je vais avoir mon diplôme et avoir un travail intéressant ! Après, je rêve de travailler pour une organisation internationale, l'Unicef, par exemple. Je veux être utile."],["L'animateur","C'est un beau projet ! Merci pour vos explications, Lucie !"]],
 vi:`MC: Hôm nay, trên Radio Campus, chúng tôi có Lucie, sinh viên ngành thương mại, để nói về năm bảo lưu. Xin chào Lucie. Vậy thì, năm bảo lưu là gì?
Lucie: Đó là tạm nghỉ trong khi học để làm những lựa chọn mới.
MC: Lựa chọn mới nào? Một chuyến đi, chẳng hạn?
Lucie: Đúng, một chuyến đi hoặc một khóa đào tạo, có nhiều khả năng. Chúng ta cũng có thể đi thực tập trong một doanh nghiệp, ở Pháp hoặc ở nước ngoài, hoặc sang nước khác để học ngôn ngữ mới.
MC: Và năm bảo lưu kéo dài bao lâu?
Lucie: 6 hoặc 12 tháng, chúng ta lựa chọn.
MC: Lucie, làm sao bạn có thể xin nghỉ một năm?
Lucie: Tui đã viết một lá thư tới hiệu trưởng trường đại học để giải thích dự án của tui và tui được chấp nhận.
MC: Vào thời điểm nào của khóa học thì chúng ta có thể dừng học?
Lucie: Thường thì sinh viên làm việc đó giữa bằng cử nhân và bằng thạc sĩ.
MC: Và trong giai đoạn này, bạn có giữ quyền lợi sinh viên, cho chỗ ở chẳng hạn?
Lucie: Có, chúng tui vẫn luôn có tư cách sinh viên.
MC: Ok, và bạn, Lucie? Bạn đã làm gì trong năm bảo lưu của bạn?
Lucie: Tui thích trẻ con, tui đã làm việc tại một trường học ở châu Phi, tại Burkina Faso. Tui đã học được nhiều thứ. Ví dụ, tui cực kì kiên nhẫn.
MC: Và dự án hiện tại của bạn?
Lucie: Tui phải hoàn thành bằng thạc sĩ. Tui hy vọng sẽ có bằng và tìm được công việc tuyệt vời! Sau đó, tui mơ ước làm việc cho tổ chức quốc tế, Unicef chẳng hạn. Tui muốn có ích.
MC: Thật là một dự án đẹp. Cảm ơn vì lời giải thích, Lucie.`,
 qa:[["Ai với ai?","MC và Lucie (sinh viên đã bảo lưu). MC phỏng vấn để giải thích năm bảo lưu là gì."],["Lucie parle…","c. d'une pause pendant les études"],["Qu'est-ce que les étudiants peuvent faire pendant la césure ?","un voyage, une formation, un stage dans une entreprise, ou partir dans un autre pays"],["Combien de temps la césure peut durer ?","six ou douze mois"],["Quand est-ce que les étudiants font une année de césure ?","Souvent, entre la licence et le master."],["Qu'est-ce que Lucie a fait pendant son année de césure ?","Elle a travaillé dans une école en Afrique, au Burkina Faso."],["Quels sont ses projets ?","Elle doit finir son master, avoir un travail intéressant, puis travailler pour une organisation internationale."],["Pour parler de ses compétences","J'aime être avec des enfants. · Je suis patient(e)."],["Pour parler de son projet professionnel","Je rêve de travailler pour une organisation internationale. · Je veux être utile. · J'espère que je vais avoir un travail intéressant."]],
 note:"Câu 7 em viết «elle doit finir mon master»; nói về Lucie thì phải là «son master».",
 vocab:[["l'animateur / l'animatrice","người dẫn chương trình"],["l'année de césure (f)","năm bảo lưu"],["une pause","khoảng nghỉ"],["un stage","kỳ thực tập"],["une entreprise","doanh nghiệp"],["à l'étranger","ở nước ngoài"],["le président de l'université","hiệu trưởng đại học"],["accepter","chấp nhận"],["garder","giữ"],["le statut d'étudiant","tư cách sinh viên"],["patient(e)","kiên nhẫn"],["un diplôme","bằng cấp"],["le rêve / rêver","giấc mơ / mơ"],["vouloir être utile","muốn có ích"]]},

{id:"r-luc",b:"b12",topic:"Học tập & công việc",kind:"Transcription",title:"Luc et sa mère",
 src:"Édito A1, page 148, L'essentiel : compréhension orale (piste 151)",
 gist:"Mẹ gọi hỏi Luc về ngày đầu ở đại học: lớp luật, thư viện, nhà ăn, bạn mới.",
 fr:[["La mère","Allô, Luc ? C'est maman."],["Luc","Bonsoir, maman !"],["Sa mère","Je t'appelle pour avoir des nouvelles. Comment se passent tes premiers jours à l'université ?"],["Luc","Très bien !"],["Sa mère","Tu as commencé les cours ? Tu es content de tes professeurs ?"],["Luc","Oui. J'ai commencé les cours ce matin. J'ai eu un cours de droit dans un amphithéâtre pendant deux heures. C'était très bien. Le prof est intéressant. Et cet après-midi, j'ai étudié à la bibliothèque pendant une heure !"],["Sa mère","Ah, très bien. Et tu as mangé où ce soir ?"],["Luc","Je suis allé au Resto U avec deux copains, Gaspard et Louis. Ils sont en première année avec moi."],["Sa mère","Et c'était bon ?"],["Luc","Pas mal. Mais maman, on peut se rappeler plus tard ?"],["Sa mère","Ah… Tu es toujours avec tes amis ?"],["Luc","Oui. Gaspard nous invite chez lui pour regarder un film."],["Sa mère","Je te laisse avec tes amis, alors. Tu m'appelles demain ?"],["Luc","D'accord, bonne soirée !"],["Sa mère","Bonne soirée, mon chéri ! Ton père et moi, on t'embrasse."],["Luc","Moi aussi ! À bientôt maman !"]],
 vi:`Mẹ: Alô, Luc? Mẹ đây
Luc: Chào buổi tối mẹ
Mẹ: Mẹ gọi để hỏi có gì mới? Ngày đầu ở trường đại học thế nào?
Luc: Rất tốt
Mẹ: Con đã bắt đầu học chưa? Con có hài lòng với giảng viên không?
Luc: Có, con bắt đầu học vào sáng nay. Con có một lớp luật ở giảng đường khoảng 2 giờ. Thật tốt. Giảng viên thì thú vị, và buổi chiều, con học ở thư viện khoảng 1 giờ
Mẹ: Ah, quá ổn. Và buổi tối con ăn chưa?
Luc: Con đã đi ăn ở nhà ăn của trường với 2 người bạn, Gaspard và Louis. Họ là sinh viên năm nhất
Mẹ: Và có ngon không?
Luc: Không tồi. Nhưng mẹ, chúng ta có thể gọi lại sau?
Mẹ: Ah, con đang ở với các bạn à?
Luc: Đúng, Gaspard mời con đến nhà nó để xem phim
Mẹ: Vậy mẹ để con đi chơi với bạn nhé. Mai con gọi mẹ nhé?
Luc: Ok mẹ, chúc buổi tối vui vẻ
Mẹ: Buổi tối vui vẻ. Bố con và mẹ ôm hôn con.
Luc: Con cũng vậy, tạm biệt mẹ`,
 qa:[["Ai với ai?","Mẹ và con trai. Mẹ gọi hỏi thăm tình hình đi học."],["Pourquoi la mère de Luc l'appelle ?","pour avoir des nouvelles de ses premiers jours à l'université"],["Qu'est-ce que Luc étudie ?","le droit"],["Qu'est-ce qu'il a fait à l'université aujourd'hui ?","un cours de droit dans un amphithéâtre (2 heures), puis il a étudié à la bibliothèque (1 heure)"],["Où il a mangé le soir ? Avec qui ?","au Resto U, avec Gaspard et Louis"],["Pourquoi il ne peut pas téléphoner longtemps ?","Il est avec ses amis : Gaspard les invite chez lui pour regarder un film."]],
 note:"«Je te laisse avec tes amis» = mẹ để con ở với bạn nhé (không phải mẹ cũng đi chơi). Mình đã sửa câu này trong bản dịch.",
 vocab:[["Quoi de neuf ?","Có gì mới không?"],["la première journée","ngày đầu tiên"],["être content(e) de","hài lòng với"],["un cours de droit","lớp luật"],["l'amphi (m)","giảng đường"],["en première année","năm nhất"],["se rappeler","gọi lại cho nhau"],["avoir des nouvelles","biết tin tức"],["Je te laisse…","Mẹ để con…"],["mon chéri","con yêu"],["un copain","bạn"],["inviter quelqu'un à","mời ai"],["Bonne soirée !","Buổi tối vui vẻ!"],["On t'embrasse","Bố mẹ ôm hôn con"]]},

{id:"r-hexagone",b:"b12",topic:"Học tập & công việc",kind:"Bài báo",title:"L'exposition Hexagone",
 src:"Édito A1, E : L'exposition Hexagone",
 gist:"Hai nhiếp ảnh gia đi khắp nước Pháp chụp 80 chân dung người Pháp ngày nay, trưng bày ở hai nhà ga. Elsa, Hana, Cyril kể về nghề.",
 fr:[["","Éric Bouvet et Yan Morvan sont photographes et journalistes. Pendant deux ans, de 2018 à 2020, ils ont voyagé en France pour interviewer et photographier des Françaises et des Français."],["","Avec les interviews, ils ont fait 80 photographies qui montrent les Français d'aujourd'hui. Il y a, par exemple, une libraire, un policier, un boucher, un agriculteur, une fleuriste, etc. L'exposition Hexagone présente ces photographies dans deux gares de France : la gare de Lyon à Paris et la gare d'Avignon-TGV. À côté de chaque photographie, un petit texte présente la personne photographiée."],["Elsa","« Je suis comédienne et danseuse. En France ou à l'étranger, je change souvent de ville pour mon travail. Je suis artiste. C'est un métier que j'adore mais, parfois, c'est difficile : j'ai un rythme très différent du rythme des autres Français. »"],["Hana","« Je suis née en Algérie et je suis arrivée en France à 2 ans. Je suis informaticienne. La France est un pays qui change mais qui garde aussi ses traditions. »"],["Cyril","« Je travaille comme chauffeur. J'ai créé mon entreprise de transport de personnes. Être indépendant, c'est une chose que j'aime. Je n'ai pas de chef, pas de directeur. Je rêve de développer cette entreprise ! »"]],
 vi:`Éric Bouvet và Yan Morvan là nhiếp ảnh gia và nhà báo. Trong khoảng 2 năm, giữa 2018 và 2020, họ đi khắp nước Pháp để phỏng vấn và chụp ảnh người Pháp. Cùng với bài phỏng vấn, họ có 80 bức ảnh cho thấy nước Pháp ngày nay. Ví dụ, có một người bán sách, một cảnh sát, một người bán thịt, một nông dân, một người bán hoa… Triển lãm Hexagone trưng bày những bức ảnh ở 2 nhà ga của Pháp: ga Lyon ở Paris và ga Avignon-TGV. Ngay cạnh mỗi bức ảnh, một đoạn giới thiệu ngắn kể chân dung của người đó.
Elsa: Tôi là diễn viên và vũ công. Ở Pháp hoặc ở nước ngoài, tôi thường xuyên đổi thành phố vì công việc. Tôi là nghệ sĩ. Đó là nghề mà tôi thích nhưng đôi khi nó khó: tôi có nhịp sống rất khác với những người Pháp khác.
Hana: Tôi sinh ra ở Algérie và đến Pháp lúc 2 tuổi. Tôi làm ngành công nghệ thông tin. Pháp là đất nước thay đổi nhưng cũng giữ lại truyền thống.
Cyril: Tôi làm nghề lái xe. Tôi đã thành lập doanh nghiệp vận tải riêng. Được độc lập là điều mà tôi thích. Tôi không có sếp, không có giám đốc. Tôi ước được phát triển doanh nghiệp này.`,
 qa:[["Où est l'exposition ?","dans deux gares de France : la gare de Lyon à Paris et la gare d'Avignon-TGV"],["Elsa","J'ai un rythme très différent du rythme des autres Français."],["Hana : la France…","un pays qui change mais qui garde aussi ses traditions"],["Cyril","Il est indépendant : il n'a pas de chef, pas de directeur."]],
 note:"Hai chỗ mình đã sửa trong bản dịch: «montrent» là cho thấy (không phải hiện đại); Hana sinh ở Algérie và đến Pháp lúc 2 tuổi (không phải đến Pháp được 2 năm); Cyril «n'a pas de chef» là không có sếp.",
 vocab:[["le photographe","nhiếp ảnh gia"],["le/la journaliste","nhà báo"],["une exposition","triển lãm"],["montrer","cho thấy, thể hiện"],["je suis né(e) en…","tôi sinh ra ở…"],["arriver en France à 2 ans","đến Pháp lúc 2 tuổi"],["travailler comme chauffeur","làm tài xế"],["le transport de personnes","chở khách"],["à l'étranger","ở nước ngoài"],["le libraire","người bán sách"],["le policier","cảnh sát"],["le boucher","người bán thịt"],["l'agriculteur (m)","nông dân"],["le fleuriste","người bán hoa"],["la gare","nhà ga"],["le comédien / la danseuse","diễn viên / vũ công"],["le rythme","nhịp sống"],["les traditions (f)","truyền thống"],["créer son entreprise","thành lập doanh nghiệp"],["indépendant(e)","độc lập"],["le chef / le directeur","sếp / giám đốc"],["développer","phát triển"]]},

{id:"r-teletravail",b:"b12",topic:"Học tập & công việc",kind:"Transcription",title:"Pour ou contre le télétravail ?",
 src:"Édito A1, page 152, F : Pour ou contre le télétravail ? (piste 152)",
 gist:"Laure vừa lên làm quản lý và thích lên văn phòng; Sacha thích làm việc từ xa vì đỡ mệt, giờ giấc linh hoạt và yên tĩnh.",
 fr:[["Sacha","Salut Laure !"],["Laure","Salut Sacha !"],["Sacha","Alors, ça y est, tu as changé de poste ? Quand est-ce que tu as signé ton nouveau contrat ?"],["Laure","La semaine dernière. Je suis responsable maintenant !"],["Sacha","Et ça te plaît ?"],["Laure","Je viens de commencer mais oui ! Je travaille beaucoup, mais c'est intéressant."],["Sacha","Ton équipe est sympa ?"],["Laure","Oui, très sympa. C'est une équipe de huit personnes."],["Sacha","Tu es contente de ton salaire ?"],["Laure","Oui, j'ai un bon salaire."],["Sacha","Super ! Et ton nouveau bureau ? Il est comment ?"],["Laure","Il est assez grand. Regarde !"],["Sacha","Ah, c'est bien la visio, je peux voir ton bureau !"],["Laure","Et toi alors, le télétravail, ça se passe bien ?"],["Sacha","Oui ! Je suis très content ! Tu sais, entre chez moi et le bureau, il y a une heure de métro. C'est trop long ! Avec le télétravail, je suis moins fatigué."],["Laure","Tu gardes les mêmes horaires de travail ?"],["Sacha","Je travaille toujours huit heures par jour, mais je peux m'organiser comme je veux. Je peux commencer plus tôt ou finir plus tard. À midi, par exemple, je peux prendre une pause-déjeuner plus longue pour faire un jogging ou aller chez le médecin. C'est pratique !"],["Laure","Moi, je n'aime pas le télétravail. Je préfère aller au bureau et travailler avec mon équipe. Et aussi, on se retrouve pour manger au restaurant d'entreprise, on parle à la machine à café…"],["Sacha","Je préfère être à la maison, c'est plus calme. Je suis plus concentré pour lire un rapport, écrire un long mail, préparer une réunion ou travailler sur un gros dossier."],["Laure","Peut-être, mais avec le télétravail, on est un peu seuls avec son ordinateur."],["Sacha","Je communique beaucoup avec mes collègues par téléphone, par courriel et en visioconférence. Et je viens trois jours par semaine pour les réunions et pour voir les collègues !"],["Laure","Justement, voilà Corinne. Bonjour, Corinne ! On peut commencer la réunion."]],
 vi:`S: Chào L
L: Chào S
S: À thì, cuối cùng bạn đổi công việc rồi à? Khi nào bạn ký hợp đồng mới?
L: Tuần trước. Giờ tui làm quản lý rồi
S: Và bạn có hài lòng không?
L: Tui mới bắt đầu nhưng ok! Tui làm nhiều lắm nhưng nó thú vị
S: Team của bạn có nice không?
L: Có, cực kì nice. Team có 8 người
S: Bạn có vui với lương của bạn không?
L: Có, tui có lương ổn
S: Tốt rồi, và văn phòng mới của bạn như nào? Trông nó ra sao?
L: Nó khá lớn. Nhìn nè
S: Ah, view rộng ghê
L: Và bạn làm việc từ xa ổn không?
S: Có, tui cực kì vui! Bạn biết đó, giữa nhà và văn phòng mất 1 tiếng đi tàu. Thật là lâu! Làm ở nhà, tui đỡ mệt hơn
L: Bạn vẫn làm giờ cũ à?
S: Tui làm 8 tiếng/ngày, nhưng tui có thể sắp xếp theo ý mình. Tui có thể bắt đầu sớm hoặc kết thúc muộn. Buổi trưa, ví dụ, tui có thể nghỉ trưa dài để đi bộ hoặc đi khám bác sĩ. Thật tiện lợi
L: Tui không thích làm việc từ xa. Tui thích tới văn phòng và làm việc cùng đồng nghiệp. Chúng tôi cũng gặp nhau để ăn ở nhà ăn công ty, nói chuyện cạnh máy pha cà phê
S: Tui thì thích làm việc yên bình. Tui tập trung hơn để đọc báo cáo, viết mail dài, chuẩn bị họp hoặc làm hồ sơ lớn
L: Có thể, nhưng làm việc từ xa, tui sẽ thấy cô đơn với chiếc máy tính của mình
S: Tui liên lạc nhiều với đồng nghiệp qua điện thoại, mail và gọi video. Và tui đến văn phòng 3 ngày/tuần để họp và gặp đồng nghiệp
L: Nhắc mới nhớ, Corinne tới kìa. Xin chào Corinne! Chúng ta họp được rồi`,
 qa:[["Ai với ai?","Hai người bạn (Sacha và Laure), hỏi nhau về công việc."],["Qui a changé de poste : Laure ou Sacha ?","Laure"],["Qui ne va pas tous les jours au bureau ?","Sacha (il vient trois jours par semaine)"],["Pourquoi Sacha aime le télétravail ?","Il est moins fatigué (une heure de métro), il peut s'organiser comme il veut, c'est plus calme et il est plus concentré."],["Pourquoi Laure n'aime pas le télétravail ?","Elle préfère travailler avec son équipe ; avec le télétravail, on est un peu seuls avec son ordinateur."],["Les tâches","lire un rapport, travailler sur un dossier, préparer une réunion"],["Les moyens de communication","la visioconférence, le téléphone, le mail"]],
 note:"S trong bản dịch của em là Sacha.",
 vocab:[["signer un contrat","ký hợp đồng"],["changer de poste","đổi vị trí công việc"],["responsable","người phụ trách, quản lý"],["ça y est","thế là xong, rốt cuộc"],["le courriel","email"],["la visioconférence / la visio","họp video"],["l'équipe (f)","nhóm, team"],["sympa","dễ thương, dễ chịu"],["le salaire","lương"],["assez","khá, đủ"],["le télétravail / télétravailler","làm việc từ xa"],["les horaires (m)","giờ làm"],["organiser","sắp xếp"],["la pause déjeuner","nghỉ trưa"],["les collègues","đồng nghiệp"],["la machine à café","máy pha cà phê"],["se concentrer","tập trung"],["un rapport","báo cáo"],["une réunion","cuộc họp"],["seul(e)","một mình, cô đơn"]]},

{id:"r-informaticien",b:"b12",topic:"Học tập & công việc",kind:"Transcription",title:"Le nouveau collègue",
 src:"Édito A1, page 154, L'essentiel : compréhension orale (piste 157)",
 gist:"Mathieu, nhân viên IT, đến sửa laptop cho Mourad, nhà báo mới vào làm, rồi rủ đi ăn trưa ở nhà ăn công ty.",
 fr:[["Mathieu","Bonjour ! Je suis Mathieu Dupuis. Je suis informaticien dans l'entreprise et je viens réparer votre ordinateur portable."],["Mourad","Mourad Hamadi. Enchanté ! Je suis journaliste."],["Mathieu","Vous êtes nouveau ?"],["Mourad","Oui, j'ai commencé lundi. C'est ma première semaine. Je suis un peu perdu."],["Mathieu","Je comprends… Votre bureau est grand !"],["Mourad","Oui. Il est assez grand mais je partage ce bureau avec une collègue qui est en réunion ce matin."],["Mathieu","Ah oui, Lise, la photographe."],["Mourad","Oui, c'est ça."],["Mathieu","Alors votre ordinateur est un peu lent ?"],["Mourad","Oui, je peux écrire et lire des mails mais je ne peux pas faire de visioconférences."],["Mathieu","Je vais regarder. Voilà, c'est réparé. Il va être plus rapide maintenant."],["Mourad","C'est une bonne nouvelle ! Merci !"],["Mathieu","Mais il est déjà midi ! Vous êtes libre pour déjeuner ? On mange ensemble au restaurant d'entreprise ?"],["Mourad","Avec plaisir !"]],
 vi:`Ma: Xin chào, tui là Mathieu Dupuis. Tui làm IT trong công ty và tui tới sửa laptop của bạn
Mo: Mourad Hamadi. Rất vui được gặp bạn, tôi là nhà báo
Ma: Bạn là người mới à?
Mo: Đúng, tôi bắt đầu làm từ thứ Hai. Là tuần đầu tiên. Tôi hơi bỡ ngỡ
Ma: Tui hiểu… Văn phòng bạn thật lớn
Mo: Đúng. Nó khá to nhưng tôi chia sẻ văn phòng này với đồng nghiệp, người đang họp sáng nay
Ma: À đúng, Lise, nhiếp ảnh gia
Mo: Đúng rồi
Ma: Máy của bạn hơi chậm à?
Mo: Đúng, tôi có thể viết và đọc mail nhưng tôi không thể gọi video
Ma: Tôi xem nhé. Đây rồi, sửa xong. Bây giờ nó sẽ rất nhanh
Mo: Thật như mới. Cảm ơn
Ma: Đến giờ trưa rồi. Bạn có rảnh đi ăn trưa không? Chúng ta ăn cùng nhau ở nhà ăn công ty nhé
Mo: Sẵn lòng`,
 qa:[["Ai với ai?","Nhân viên IT và nhà báo mới. Mathieu đến sửa máy tính."],["Quelle est la profession de Mathieu ? De Mourad ? De Lise ?","Mathieu est informaticien. Mourad est journaliste. Lise est photographe."],["Pourquoi Lise n'est pas dans son bureau ?","Elle est en réunion ce matin."],["Quel est le problème avec l'ordinateur de Mourad ?","Il est un peu lent : Mourad ne peut pas faire de visioconférences."],["Qu'est-ce que Mourad et Mathieu vont faire maintenant ?","Ils vont déjeuner ensemble au restaurant d'entreprise."]],
 note:"Mourad bắt đầu làm từ lundi (thứ Hai), không phải thứ Ba. Mình đã sửa trong bản dịch.",
 vocab:[["l'informaticien (m)","nhân viên IT"],["venir + V-inf","đến để làm gì"],["l'ordinateur portable","laptop"],["Enchanté(e) !","Rất vui được gặp!"],["lundi","thứ Hai"],["être en réunion","đang họp"],["le / la photographe","nhiếp ảnh gia"],["une visioconférence","họp video"],["C'est réparé.","Sửa xong rồi."],["une bonne nouvelle","tin vui"],["déjà midi","đã trưa rồi"],["libre pour déjeuner","rảnh để ăn trưa"],["réparer","sửa"],["nouveau / nouvelle","mới"],["perdu(e)","bỡ ngỡ, lạc"],["partager","chia sẻ"],["lent(e) ≠ rapide","chậm ≠ nhanh"],["un appel vidéo","cuộc gọi video"],["le restaurant d'entreprise","nhà ăn công ty"],["Avec plaisir !","Sẵn lòng!"]]}
];
const RTOPICS=[...new Set(READS.map(r=>r.topic))];
const RVOCAB=(()=>{const seen=new Set(),out=[];READS.forEach(r=>(r.vocab||[]).forEach(([fr,vi])=>{const k=fr.toLowerCase();if(seen.has(k))return;seen.add(k);out.push({fr,vi,r});}));return out;})();

let readQ="";
function rvWord(fr,vi,r){return `<div class="rv-w"><span class="fr" lang="fr" tabindex="0">${esc(fr)}</span><span class="vi">${esc(vi)}</span>${r?`<button class="rv-from" data-rd="${r.id}">${esc(r.title)}</button>`:""}</div>`;}
function viewRead(){
  const done=S.readDone||(S.readDone={});
  if(S.rd==="__vocab"){viewReadVocab();return;}
  const r=READS.find(x=>x.id===S.rd);
  if(r){viewReading(r);return;}
  const nd=READS.filter(x=>done[x.id]).length;
  main.innerHTML=`<header class="head"><div><p class="eyebrow">Lecture · ${READS.length} bài đọc · ${RVOCAB.length} từ</p><h1>Reading</h1><p class="lede">Tất cả bài đọc trong các file BTVN trên Canva, gom theo chủ đề. Mỗi bài có bản dịch em đã làm, ý chính và từ vựng để ôn.</p></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn ghost" id="rd-vocab">Tất cả từ vựng (${RVOCAB.length})</button><button class="btn" id="rd-study">Ôn từ theo chủ đề</button></div></header>
  <div class="paper" style="margin-bottom:24px;display:grid;gap:8px"><div class="mbar"><i class="l3" style="width:${nd/READS.length*100}%"></i></div><span class="small muted">Đã đọc ${nd} / ${READS.length} bài</span></div>
  ${RTOPICS.map(t=>`<h2 class="rd-h">${esc(t)}</h2><div class="lessons">${READS.filter(x=>x.topic===t).map(x=>`<button class="lcard" data-rd="${x.id}"><div class="top"><span>${esc(RLINK[x.b][0])}</span>${done[x.id]?'<span class="pill done">đã đọc</span>':`<span class="pill new">${esc(x.kind)}</span>`}</div>
    <h3>${esc(x.title)}</h3><p class="small muted" style="margin:0">${esc(x.gist)}</p><div class="meta"><span>${(x.vocab||[]).length} từ${x.fr?" · có bản gốc":""}${x.vi?" · có bản dịch":""}</span></div></button>`).join("")}</div>`).join("")}`;
  $("#rd-vocab").onclick=$("#rd-study").onclick=()=>{S.rd="__vocab";save();render();window.scrollTo({top:0});};
  main.querySelectorAll("[data-rd]").forEach(b=>b.onclick=()=>{S.rd=b.dataset.rd;save();render();window.scrollTo({top:0});});
}
function viewReading(r){
  const done=S.readDone,i=READS.indexOf(r),prev=READS[i-1],next=READS[i+1],[ln,url]=RLINK[r.b];
  const showVi=!!S.rdVi;
  const frBlock=r.fr?`<section class="sheet rd-text"><h3 class="rd-sh">Bản gốc tiếng Pháp</h3>${r.fr.map(([who,t])=>`<p class="rd-line">${who?`<b class="rd-who">${esc(who)}</b>`:""}<span class="fr" lang="fr" tabindex="0">${esc(t)}</span>${sayBtn(t)}</p>`).join("")}${r.src?`<p class="small muted" style="margin-top:14px"><i>${esc(r.src)}</i></p>`:""}</section>`:"";
  const viBlock=r.vi?(r.fr?`<details class="rd-vi" ${showVi?"open":""}><summary>${r.viRef?"Bản dịch tham khảo":"Bản dịch của em"}</summary><p class="rd-pre">${esc(r.vi)}</p></details>`
      :`<section class="sheet rd-text"><h3 class="rd-sh">Bản dịch của em <small>Bản gốc tiếng Pháp nằm trong ảnh sách trên Canva</small></h3><p class="rd-pre">${esc(r.vi)}</p></section>`):"";
  const noText=!r.fr&&!r.vi?`<div class="wr-miss small" style="margin:0">Bài này là ảnh chụp trang sách trong Canva, chưa có bản chép lại. Mở <a href="${url}" target="_blank" rel="noopener">${esc(ln)}</a> để đọc bản gốc.</div>`:"";
  const qa=r.qa?`<section class="paper rd-qa"><h3 class="rd-sh">Ý chính & câu trả lời</h3><dl>${r.qa.map(([q,a])=>`<dt>${esc(q)}</dt><dd>${!VI.test(a)?`<span class="fr" lang="fr" tabindex="0">${esc(a)}</span>`:esc(a)}</dd>`).join("")}</dl></section>`:"";
  main.innerHTML=`<div class="lnav"><button class="back" id="rd-back" style="margin:0">← Tất cả bài đọc</button>
   <a class="btn ghost" href="${url}" target="_blank" rel="noopener" style="padding:8px 14px;font-size:13px">Mở ${esc(ln)} trên Canva ↗</a></div>
  <header class="head"><div><p class="eyebrow">${esc(r.topic)} · ${esc(r.kind)}</p><h1>${esc(r.title)}</h1><p class="lede">${esc(r.gist)}</p></div></header>
  <div class="rd-grid"><div class="rd-main">${frBlock}${viBlock}${noText}${qa}${r.note?`<p class="dlg-note">${esc(r.note)}</p>`:""}</div>
  <aside class="rd-side"><h3 class="rd-sh">Từ vựng · ${(r.vocab||[]).length}</h3><div class="rd-acts"><button class="btn ghost" id="rd-learn">Thẻ lật</button><button class="btn" id="rd-type">Gõ từ</button><button class="btn ghost" id="rd-dict">Nghe chép</button></div><div class="rv-list">${(r.vocab||[]).map(([f,v])=>rvWord(f,v)).join("")}</div><p class="small muted">Bấm vào từ tiếng Pháp để nghe.</p></aside></div>
  <div class="pager" style="margin-top:26px">${prev?`<button class="btn ghost" data-go="${prev.id}">← ${esc(prev.title)}</button>`:"<span></span>"}
   <button class="btn ${done[r.id]?"ghost":""}" id="rd-done">${done[r.id]?"✓ Đã đọc":"Đánh dấu đã đọc"}</button>
   ${next?`<button class="btn ghost" data-go="${next.id}">${esc(next.title)} →</button>`:"<span></span>"}</div>`;
  $("#rd-back").onclick=()=>{S.rd=null;save();render();};
  $("#rd-done").onclick=()=>{done[r.id]=!done[r.id];save();render();};
  $("#rd-learn").onclick=()=>startSession({rd:1,reading:r.id},"rd");
  $("#rd-type").onclick=()=>startTyping({rd:1,reading:r.id},"rd");
  $("#rd-dict").onclick=()=>startDictation({rd:1,reading:r.id},"rd");
  const d=main.querySelector(".rd-vi");if(d)d.ontoggle=()=>{S.rdVi=d.open;save();};
  main.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{S.rd=b.dataset.go;save();render();window.scrollTo({top:0});});
}
function viewReadVocab(){
  main.innerHTML=`<button class="back" id="rd-back">← Tất cả bài đọc</button>
  <header class="head"><div><p class="eyebrow">Lecture · từ vựng</p><h1>Từ vựng từ bài đọc</h1><p class="lede">${RVOCAB.length} từ và cụm từ gom từ ${READS.length} bài đọc, không lặp. Bấm tên bài để mở lại bài đó.</p></div>
  <label class="search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" id="rd-q" placeholder="Tìm từ (Pháp hoặc Việt)" value="${esc(readQ)}"></label></header>
  <div id="rd-body"></div>`;
  const body=$("#rd-body"),q=$("#rd-q");
  const draw=()=>{const s=strip(norm(readQ));
    if(s){const r=RVOCAB.filter(e=>strip(norm(e.fr+" "+e.vi)).includes(s));
      body.innerHTML=r.length?`<p class="small muted">${r.length} kết quả</p><div class="rv-list rv-wide">${r.map(e=>rvWord(e.fr,e.vi,e.r)).join("")}</div>`:`<div class="empty"><b>Không tìm thấy “${esc(readQ)}”.</b>Thử gõ ngắn hơn hoặc gõ không dấu.</div>`;}
    else body.innerHTML=RTOPICS.map(t=>{const es=RVOCAB.filter(e=>e.r.topic===t),ws=RWORDS.filter(w=>w.rdTopic===t),c=dist(ws),due=ws.filter(w=>isDue(w.key)).length;
      return `<div class="rd-th"><h2 class="rd-h">${esc(t)} <small>${es.length} từ · ${c[2]+c[3]} đã nhớ${due?` · <b class="rd-due">${due} đến hạn</b>`:""}</small></h2>
      <div class="acts"><button class="btn ghost" data-rlearn="${esc(t)}">Thẻ lật</button><button class="btn" data-rtype="${esc(t)}">Gõ từ</button><button class="btn ghost" data-rdict="${esc(t)}">Nghe chép</button></div></div>${mbar(c)}<div class="rv-list rv-wide">${es.map(e=>rvWord(e.fr,e.vi,e.r)).join("")}</div>`;}).join("");
    body.querySelectorAll("[data-rlearn]").forEach(b=>b.onclick=()=>startSession({rd:1,rdTopic:b.dataset.rlearn},"rd"));
    body.querySelectorAll("[data-rtype]").forEach(b=>b.onclick=()=>startTyping({rd:1,rdTopic:b.dataset.rtype},"rd"));
    body.querySelectorAll("[data-rdict]").forEach(b=>b.onclick=()=>startDictation({rd:1,rdTopic:b.dataset.rdict},"rd"));
    body.querySelectorAll("[data-rd]").forEach(b=>b.onclick=()=>{S.rd=b.dataset.rd;save();render();window.scrollTo({top:0});});};
  q.oninput=()=>{readQ=q.value;draw();};draw();
  $("#rd-back").onclick=()=>{S.rd=null;save();render();};
}
