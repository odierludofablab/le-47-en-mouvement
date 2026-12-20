/** Từ điển tiếng Việt. Première traduction complète : chaque chaîne est à relire par une personne dont c'est la langue. */
import type { Dico } from './index';

export const vi: Dico = {
  // ── Commun ──
  'commun.facultatif': 'không bắt buộc', // à relire
  'commun.auChoix': 'Tùy chọn', // à relire
  'commun.nePasRemplir': 'Không điền vào ô này', // à relire
  'commun.demo.html': '<b>Chế độ minh họa.</b> Đây là dữ liệu ví dụ, không có gì được ghi vào cơ sở dữ liệu.', // à relire
  'commun.demo.email': 'Ở chế độ minh họa, không có e-mail nào được gửi đi. Đây là đường liên kết mà thư sẽ chứa:', // à relire

  // ── Erreurs de formulaire ──
  'erreur.champs': 'Còn thiếu tên, họ hoặc một địa chỉ e-mail hợp lệ.', // à relire
  'erreur.rgpd': 'Hãy đánh dấu ô đồng ý để hồ sơ của bạn có thể được tạo.', // à relire
  'erreur.titre': 'Cần có tiêu đề để lưu đề xuất.', // à relire
  'erreur.serveur': 'Có trục trặc kỹ thuật từ phía chúng tôi. Bạn hãy thử lại sau giây lát.', // à relire
  'erreur.format': 'Không đọc được yêu cầu. Bạn hãy thử lại.', // à relire
  'erreur.offre': 'Đề xuất này không gắn với hồ sơ của bạn.', // à relire
  'erreur.trop': 'Quá nhiều yêu cầu trong thời gian ngắn. Bạn hãy thử lại sau một giờ.', // à relire

  // ── Formulaire fiche ──
  'fiche.sec.identite': 'Tôi là ai', // à relire
  'fiche.prenom': 'Tên', // à relire
  'fiche.nom': 'Họ', // à relire
  'fiche.email': 'E-mail', // à relire
  'fiche.email.aide': 'Mỗi người một hồ sơ: chỉ cần e-mail của bạn để tạo. Bạn sẽ nhận được đường liên kết cá nhân qua e-mail này.', // à relire
  'fiche.email.fixe': 'E-mail của hồ sơ không sửa được tại đây: hãy viết cho chúng tôi để thay đổi.', // à relire
  'fiche.metier': 'Nghề nghiệp, hoạt động', // à relire
  'fiche.metier.ex': 'vd. quay phim, huấn luyện viên, lập trình viên…', // à relire
  'fiche.langues': 'Ngôn ngữ làm việc', // à relire
  'fiche.lieux': 'Nơi tôi làm việc', // à relire
  'fiche.sec.facon': 'Cách làm của tôi', // à relire
  'fiche.facon.aide': 'Nhiều người có thể đưa ra những đề xuất gần giống nhau: cách làm của bạn giúp người khác lựa chọn.', // à relire
  'fiche.raison': 'Lý do tồn tại của tôi', // à relire
  'fiche.raison.aide': 'một câu', // à relire
  'fiche.raison.ex': 'vd. Ghi hình sức sống của các tập thể mà không đóng khung nó.', // à relire
  'fiche.ingredients': 'Nguyên liệu của tôi', // à relire
  'fiche.ingredients.aide': 'Mỗi dòng một ý. Điều làm nên cách làm của bạn: “làm như thế nào” hơn là “làm gì”.', // à relire
  'fiche.ingredients.ex': 'vd. Bắt đầu từ thực tế\nNhóm tối đa 12 người', // à relire
  'fiche.postures': 'Vai trò', // à relire
  'fiche.postures.aide': 'những cách bạn tham gia và đồng hành', // à relire
  'fiche.references': 'Kinh nghiệm tiêu biểu', // à relire
  'fiche.references.ex': 'khách hàng, nơi làm việc hoặc dự án đáng nhớ', // à relire
  'fiche.sec.trouve': 'Để mọi người tìm thấy tôi', // à relire
  'fiche.trouve.aide': 'Không bắt buộc. Những thông tin này dùng cho bộ lọc của trang “Những người bạn”.', // à relire
  'fiche.reseaux': 'Mạng lưới', // à relire
  'fiche.causes': 'Lĩnh vực tâm huyết', // à relire
  'fiche.causes.aide': 'những điều thôi thúc bạn', // à relire
  'fiche.categories': 'Kỹ năng', // à relire
  'fiche.categories.aide': 'phần chi tiết sẽ mở ra theo lựa chọn của bạn', // à relire
  'fiche.sous': '{categorie}: nêu rõ hơn', // à relire
  'fiche.pratiques': 'Phương pháp và công cụ', // à relire
  'fiche.portes': 'Cửa vào', // à relire
  'fiche.portes.aide': 'những trang web đối tác mà bạn đồng ý xuất hiện', // à relire
  'fiche.sec.affichage': 'Những gì tôi hiển thị', // à relire
  'fiche.intention': 'Tôi đã chia sẻ ý định của mình trên {canal} (chỉ là lời tự khai).', // à relire
  'fiche.visible': 'Tôi đồng ý để hồ sơ của mình xuất hiện trong Le Vivier du 47, trên các trang “Những người bạn” và “Đề xuất và dịch vụ”.', // à relire
  'fiche.emailVisible': 'E-mail của tôi có thể được hiển thị làm cách liên hệ.', // à relire
  'fiche.rgpd': 'Tôi đồng ý để thông tin của mình được lưu giữ nhằm tạo hồ sơ và đăng các đề xuất của tôi. Tôi có thể sửa hoặc gỡ bất cứ lúc nào bằng đường liên kết cá nhân.', // à relire
  'fiche.creer': 'Tạo hồ sơ của tôi', // à relire
  'fiche.enregistrer': 'Lưu hồ sơ của tôi', // à relire

  // ── /commencer ──
  'commencer.titre': 'Bắt đầu', // à relire
  'commencer.desc': 'Tạo hồ sơ của bạn trong Le Vivier du 47 trong hai phút, không cần tài khoản hay mật khẩu.', // à relire
  'commencer.surtitre': 'Le Vivier du 47 · bắt đầu', // à relire
  'commencer.intro': 'Trước hết là hồ sơ của bạn, trong hai phút và không cần tài khoản: chỉ cần e-mail. Bạn sẽ nhận được một đường liên kết cá nhân để quay lại. Sau đó là các đề xuất của bạn, mỗi đề xuất năm phút: chúng hiển thị ngay, đúng như bạn viết.', // à relire
  'commencer.intention.html': '<b>Trước khi bắt đầu: chia sẻ ý định.</b> Hãy báo trước những gì bạn sắp đăng trên <a href="{url}" rel="noopener">{canal}</a>. Đây là cách chúng ta thường cùng nhau quyết định: ai cũng có thể đặt câu hỏi, gợi ý cải thiện hoặc nêu ý kiến phản đối. <a href="{invite}" rel="noopener">Bạn chưa có mặt trên Slack? Hãy tham gia</a>.', // à relire
  'commencer.deja.html': 'Bạn đã có hồ sơ? <a href="{url}">Nhận đường liên kết cá nhân của bạn</a>.', // à relire

  // ── /modifier ──
  'modifier.titre': 'Tìm lại hồ sơ của tôi', // à relire
  'modifier.desc': 'Nhận qua e-mail đường liên kết cá nhân mở hồ sơ và các đề xuất của bạn.', // à relire
  'modifier.surtitre': 'Le Vivier du 47 · đường liên kết cá nhân của tôi', // à relire
  'modifier.intro': 'Bạn đã có hồ sơ? Hãy nhập e-mail: chúng tôi sẽ gửi lại đường liên kết cá nhân cho bạn. Đường liên kết này mở hồ sơ và các đề xuất của bạn, để bạn bổ sung, thêm mới hoặc gỡ xuống.', // à relire
  'modifier.email': 'E-mail của bạn', // à relire
  'modifier.bouton': 'Nhận đường liên kết', // à relire
  'modifier.envoye': 'Nếu có hồ sơ với địa chỉ này, một đường liên kết vừa được gửi đi. Bạn nhớ xem cả hộp thư rác.', // à relire
  'modifier.connue': 'Đã có hồ sơ với địa chỉ này: chúng tôi vừa gửi đường liên kết cá nhân cho bạn.', // à relire
  'modifier.nouveau': 'Một đường liên kết mới vừa được gửi đi. Đường liên kết cũ không còn dùng được.', // à relire
  'modifier.pasDeFiche.html': 'Bạn chưa có hồ sơ? <a href="{url}">Bắt đầu tại đây</a>, chỉ mất hai phút.', // à relire

  // ── /ma-fiche ──
  'maFiche.titre': 'Hồ sơ của tôi', // à relire
  'maFiche.desc': 'Hồ sơ và các đề xuất của bạn trong Le Vivier du 47.', // à relire
  'maFiche.surtitre': 'Le Vivier du 47 · hồ sơ của tôi', // à relire
  'maFiche.bonjour': 'Xin chào {prenom}', // à relire
  'maFiche.intro': 'Trang này là của bạn: nó mở bằng đường liên kết cá nhân của bạn. Hãy giữ đường liên kết cho riêng mình.', // à relire
  'maFiche.invalide.titre': 'Đường liên kết này không còn hiệu lực', // à relire
  'maFiche.invalide.txt': 'Có thể nó đã được thay bằng một đường liên kết mới hơn. Hãy nhập e-mail: chúng tôi sẽ gửi lại đường liên kết đúng cho bạn.', // à relire
  'maFiche.ok.enregistre': 'Hồ sơ của bạn đã được lưu.', // à relire
  'maFiche.ok.retire': 'Hồ sơ và các đề xuất của bạn không còn hiển thị. Chúng vẫn nằm trong cơ sở dữ liệu: hãy viết cho chúng tôi để xóa hẳn, hoặc quay lại đưa chúng lên lại bằng chính đường liên kết này.', // à relire
  'maFiche.ok.remis': 'Hồ sơ của bạn đã hiển thị trở lại. Hãy đưa từng đề xuất lên lại ở bên dưới.', // à relire
  'maFiche.ok.offre': 'Đề xuất của bạn đã được đăng.', // à relire
  'maFiche.ok.offreMaj': 'Đề xuất của bạn đã được lưu.', // à relire
  'maFiche.ok.offreRetiree': 'Đề xuất này không còn hiển thị.', // à relire
  'maFiche.ok.offreRemise': 'Đề xuất này đã hiển thị trở lại.', // à relire
  'maFiche.etat.masquee': 'Hồ sơ của bạn hiện chưa được hiển thị.', // à relire
  'maFiche.remettre': 'Hiển thị lại hồ sơ của tôi', // à relire
  'maFiche.offres.titre': 'Đề xuất của tôi', // à relire
  'maFiche.offres.vide': 'Hiện chưa có đề xuất nào.', // à relire
  'maFiche.offres.ajouter': 'Thêm một đề xuất', // à relire
  'maFiche.offres.autre': 'Thêm một đề xuất khác', // à relire
  'maFiche.offres.voirFiche': 'Xem hồ sơ của tôi', // à relire
  'maFiche.offres.voirOffre': 'Xem đề xuất', // à relire
  'maFiche.offre.enLigne': 'đang hiển thị', // à relire
  'maFiche.offre.retiree': 'đã gỡ', // à relire
  'maFiche.offre.modifier': 'Sửa', // à relire
  'maFiche.offre.retirer': 'Gỡ xuống', // à relire
  'maFiche.offre.remettre': 'Hiển thị lại', // à relire
  'maFiche.fiche.titre': 'Hồ sơ của tôi', // à relire
  'maFiche.lien.titre': 'Đường liên kết cá nhân của tôi', // à relire
  'maFiche.lien.txt': 'Đường liên kết không hết hạn. Nếu bạn nghĩ nó đã bị chia sẻ ra ngoài, hãy yêu cầu một đường liên kết mới: đường liên kết cũ sẽ ngừng hoạt động ngay.', // à relire
  'maFiche.lien.bouton': 'Nhận đường liên kết mới', // à relire
  'maFiche.retrait.titre': 'Gỡ hồ sơ của tôi khỏi Le Vivier du 47', // à relire
  'maFiche.retrait.txt': 'Hồ sơ và tất cả đề xuất của bạn sẽ ngừng hiển thị. Không có gì bị xóa: bạn có thể quay lại.', // à relire
  'maFiche.retrait.bouton': 'Gỡ hồ sơ của tôi khỏi Le Vivier du 47', // à relire

  // ── Formulaire offre ──
  'offre.nouvelle.titre': 'Thêm một đề xuất', // à relire
  'offre.modifier.titre': 'Sửa đề xuất của tôi', // à relire
  'offre.desc': 'Đăng một đề xuất trong Le Vivier du 47: đề xuất hiển thị ngay, đúng như bạn viết.', // à relire
  'offre.surtitre': 'Le Vivier du 47 · đề xuất của tôi', // à relire
  'offre.intro': 'Năm phút: chỉ cần một tiêu đề để bắt đầu. Đề xuất của bạn hiển thị ngay, đúng như bạn viết, và bạn có thể sửa lại bất cứ lúc nào.', // à relire
  'offre.bienvenue': 'Hồ sơ của bạn đã được tạo. Hãy thêm đề xuất đầu tiên, hoặc quay lại sau: đường liên kết đã nằm trong hộp thư của bạn.', // à relire
  'offre.titre': 'Tiêu đề của đề xuất', // à relire
  'offre.titre.ex': 'vd. Cuộc đi bộ ngược dòng thời gian', // à relire
  'offre.sousTitre': 'Tiêu đề phụ', // à relire
  'offre.sousTitre.aide': 'ý định, định hướng', // à relire
  'offre.description': 'Mô tả', // à relire
  'offre.description.ex': 'Nhu cầu mà bạn đáp ứng, điều người tham gia trải qua, điều họ nhận được.', // à relire
  'offre.postures': 'Vai trò trong đề xuất này', // à relire
  'offre.postures.aide': 'mở ra các phần chi tiết liên quan', // à relire
  'offre.coaching': 'Loại hình coaching', // à relire
  'offre.soin': 'Nhóm phương pháp chăm sóc', // à relire
  'offre.modalites': 'Phương thức', // à relire
  'offre.publics': 'Dành cho ai', // à relire
  'offre.publics.aide': 'một hoặc nhiều nhóm đối tượng', // à relire
  'offre.formats': 'Hình thức thực hiện', // à relire
  'offre.tarification': 'Cách tính phí', // à relire
  'offre.tarification.aide': 'Mức phí được trao đổi trực tiếp với người đăng.', // à relire
  'offre.langue': 'Ngôn ngữ của đề xuất', // à relire
  'offre.langue.aide': 'ngôn ngữ mà đề xuất này được viết', // à relire
  'offre.structure': 'Tổ chức đứng tên đề xuất', // à relire
  'offre.structure.aide': 'nếu đề xuất do một tổ chức đứng tên thay vì cá nhân bạn', // à relire
  'offre.visuel': 'Hình ảnh của đề xuất', // à relire
  'offre.visuel.aide': 'địa chỉ của một hình ảnh trên mạng (https://…)', // à relire
  'offre.publier': 'Đăng đề xuất của tôi', // à relire
  'offre.enregistrer': 'Lưu đề xuất của tôi', // à relire
  'offre.retour': 'Quay lại hồ sơ của tôi', // à relire

  // ── E-mails ──
  'email.signature': 'Le Vivier du 47 · đề xuất và dịch vụ của những người bạn của 47', // à relire
  'email.bonjour': 'Xin chào {prenom},', // à relire
  'email.lien.objet': 'Đường liên kết của bạn đến Le Vivier du 47', // à relire
  'email.lien.corps1': 'Đây là đường liên kết cá nhân để bạn tìm lại hồ sơ và các đề xuất của mình trong Le Vivier du 47:', // à relire
  'email.lien.corps2': 'Hãy giữ lại thư này: lần nào cũng dùng cùng một đường liên kết. Nếu bạn không yêu cầu, hãy bỏ qua thư này, không có gì thay đổi.', // à relire
  'email.bienvenue.objet': 'Hồ sơ của bạn đã có trong Le Vivier du 47', // à relire
  'email.bienvenue.corps1': 'Hồ sơ của bạn đã được tạo. Để bổ sung, thêm đề xuất hoặc gỡ hồ sơ, hãy dùng đường liên kết cá nhân này:', // à relire
  'email.bienvenue.corps2': 'Hãy giữ lại thư này: đây là chìa khóa của bạn. Các đề xuất được đăng sẽ hiển thị ngay, đúng như bạn viết.', // à relire
  // ── Photo (formulaire fiche) ──
  'fiche.photo': 'Ảnh', // à relire
  'fiche.photo.aide': 'Nên dùng ảnh chân dung hình vuông. JPEG, PNG hoặc WebP, tối đa 3 MB.', // à relire
  'fiche.photo.trop': 'Hình ảnh này vượt quá 3 MB. Hãy chọn một ảnh nhẹ hơn.', // à relire
  'fiche.photo.retirer': 'Gỡ ảnh của tôi', // à relire
  'erreur.photo': 'Hồ sơ của bạn đã được lưu, nhưng ảnh thì chưa: JPEG, PNG hoặc WebP, tối đa 3 MB.', // à relire
  'maFiche.voirPublique': 'Xem hồ sơ của tôi như đang được hiển thị', // à relire

  // ── En-tête et pied de page ──
  'site.desc': 'Le Vivier du 47 tập hợp các đề xuất và dịch vụ của những người bạn của 47, do chính mỗi người tự mô tả.', // à relire
  'site.baseline': 'đề xuất và dịch vụ của những người bạn của 47', // à relire
  'nav.contenu': 'Đi đến nội dung', // à relire
  'nav.accueil': 'trang chủ', // à relire
  'nav.label': 'Điều hướng chính', // à relire
  'nav.amis': 'Những người bạn', // à relire
  'nav.offres': 'Đề xuất và dịch vụ', // à relire
  'nav.intentions': 'Các ý định', // à relire
  'nav.portes': 'Giới thiệu lại đề xuất', // à relire
  'nav.maFiche': 'Hồ sơ của tôi', // à relire
  'nav.deposer': 'Đăng đề xuất của tôi', // à relire
  'nav.menu': 'Menu', // à relire
  'pied.phrase': 'Đề xuất và dịch vụ của những người bạn của 47, do chính mỗi người tự mô tả.', // à relire
  'pied.explorer': 'Khám phá', // à relire
  'pied.commencer': 'Bắt đầu', // à relire
  'pied.commun': 'Của chung', // à relire
  'pied.intentions': 'Các chia sẻ ý định', // à relire
  'pied.reprendre': 'Giới thiệu lại đề xuất', // à relire
  'pied.coulisses': 'Hậu trường', // à relire
  'pied.portes': 'Cửa vào', // à relire
  'pied.enProjet': 'Đang chuẩn bị', // à relire
  'pied.autour': 'Xung quanh', // à relire
  'pied.donnees': 'Dữ liệu được lưu trữ trên Airtable', // à relire
  'pied.credit': 'Thiết kế và thực hiện: Ludofablab · Đối tác: ADNV', // à relire

  // ── Contact ──
  'contact.ecrire': 'Viết cho {prenom}', // à relire
  'contact.slack': 'Liên hệ qua Slack', // à relire
  'contact.canal': 'Kênh {canal}', // à relire

  // ── Cartes ──
  'carte.voirFiche': 'Xem hồ sơ', // à relire
  'carte.voirFicheDe': 'Xem hồ sơ của {nom}', // à relire
  'carte.voirOffre': 'Xem đề xuất', // à relire
  'carte.voirOffreDe': 'Xem đề xuất: {titre}', // à relire
  'carte.offres.une': '1 đề xuất', // à relire
  'carte.offres.plusieurs': '{n} đề xuất', // à relire
  'carte.par': 'của', // à relire
  'carte.pourQui': 'Dành cho ai', // à relire
  'carte.format': 'Hình thức', // à relire
  'carte.tarification': 'Cách tính phí', // à relire
  'carte.langue': 'Ngôn ngữ', // à relire

  // ── Listes et filtres ──
  'liste.demo.html': '<b>Chế độ minh họa.</b> Các nội dung này là ví dụ.', // à relire
  'liste.sur': 'trên {total}', // à relire
  'liste.toutAfficher': 'Hiển thị tất cả', // à relire
  'filtre.titre': 'Lọc', // à relire
  'filtre.effacer': 'Xóa tất cả', // à relire
  'filtre.chercher': 'Tìm kiếm', // à relire
  'filtre.appliquer': 'Áp dụng bộ lọc', // à relire
  'filtre.competences': 'Kỹ năng', // à relire
  'filtre.postures': 'Vai trò', // à relire
  'filtre.causes': 'Lĩnh vực tâm huyết', // à relire
  'filtre.langue': 'Ngôn ngữ', // à relire
  'filtre.ou': 'Ở đâu', // à relire
  'filtre.pourQui': 'Dành cho ai', // à relire
  'filtre.format': 'Hình thức', // à relire
  'filtre.label.fiches': 'Bộ lọc hồ sơ', // à relire
  'filtre.label.offres': 'Bộ lọc đề xuất', // à relire

  // ── /amis ──
  'amis.titre': 'Những người bạn', // à relire
  'amis.desc': 'Những người bạn của 47: kỹ năng, lĩnh vực tâm huyết và cách họ tham gia, đồng hành.', // à relire
  'amis.surtitre': 'Le Vivier du 47 · những người bạn', // à relire
  'amis.h1': 'Những người bạn của 47', // à relire
  'amis.intro': 'Chúng ta bước vào Le Vivier du 47 qua từng con người. Mỗi hồ sơ do chính người đó viết và cập nhật, và chỉ xuất hiện ở đây khi người đó đồng ý.', // à relire
  'amis.chercher.ex': 'Tên, nghề nghiệp, kỹ năng…', // à relire
  'amis.compte.une.html': '<b>{n}</b> hồ sơ', // à relire
  'amis.compte.plusieurs.html': '<b>{n}</b> hồ sơ', // à relire
  'amis.vide': 'Không có hồ sơ nào phù hợp. Hãy nới rộng bộ lọc hoặc tìm một từ khác.', // à relire

  // ── /offres ──
  'offres.titre': 'Đề xuất và dịch vụ', // à relire
  'offres.desc': 'Đề xuất và dịch vụ của những người bạn của 47, đúng như khi được đăng.', // à relire
  'offres.surtitre': 'Le Vivier du 47', // à relire
  'offres.h1': 'Đề xuất và dịch vụ', // à relire
  'offres.intro': 'Mọi đề xuất đã đăng đều hiển thị, theo thứ tự bảng chữ cái. Mỗi đề xuất nêu rõ cách tính phí; mức phí do hai bên trao đổi trực tiếp với nhau.', // à relire
  'offres.chercher.ex': 'Từ khóa, tên, họ…', // à relire
  'offres.compte.une.html': '<b>{n}</b> đề xuất', // à relire
  'offres.compte.plusieurs.html': '<b>{n}</b> đề xuất', // à relire
  'offres.vide': 'Không có đề xuất nào phù hợp. Hãy nới rộng bộ lọc hoặc tìm một từ khác.', // à relire

  // ── Page d'une personne ──
  'pAmi.surtitre': 'Le Vivier du 47 · những người bạn', // à relire
  'pAmi.desc': '{nom}, trong Le Vivier du 47.', // à relire
  'pAmi.ingredients': 'Nguyên liệu của tôi', // à relire
  'pAmi.langues': 'Ngôn ngữ', // à relire
  'pAmi.lieux': 'Nơi tôi làm việc', // à relire
  'pAmi.portes': 'Cửa vào', // à relire
  'pAmi.offres': 'Các đề xuất của {prenom}', // à relire
  'pAmi.detail': 'Chi tiết', // à relire
  'pAmi.postures': 'Vai trò', // à relire
  'pAmi.competences': 'Kỹ năng', // à relire
  'pAmi.pratiques': 'Phương pháp và công cụ', // à relire
  'pAmi.causes': 'Lĩnh vực tâm huyết', // à relire
  'pAmi.reseaux': 'Mạng lưới', // à relire
  'pAmi.references': 'Kinh nghiệm tiêu biểu', // à relire
  'pAmi.contact': 'Liên hệ', // à relire
  'pAmi.maj': 'Hồ sơ cập nhật vào {date}', // à relire
  'pAmi.retour': '← Tất cả những người bạn', // à relire
  'pAmi.introuvable.titre': 'Hồ sơ này không được hiển thị', // à relire
  'pAmi.introuvable.txt': 'Có thể người này đã gỡ hồ sơ, hoặc địa chỉ trang đã thay đổi.', // à relire

  // ── Page d'une offre ──
  'pOffre.surtitre': 'Le Vivier du 47 · một đề xuất', // à relire
  'pOffre.desc': '{titre}, một đề xuất của {nom} trong Le Vivier du 47.', // à relire
  'pOffre.structure': 'Đề xuất do {structure} đứng tên', // à relire
  'pOffre.description': 'Nội dung cụ thể', // à relire
  'pOffre.contact': 'Liên hệ', // à relire
  'pOffre.voirFiche': 'Xem hồ sơ của {prenom}', // à relire
  'pOffre.imageAlt': 'Hình ảnh của đề xuất “{titre}”', // à relire
  'pOffre.retour': '← Tất cả đề xuất', // à relire
  'pOffre.introuvable.titre': 'Đề xuất này không được hiển thị', // à relire
  'pOffre.introuvable.txt': 'Có thể người đăng đã gỡ đề xuất, hoặc địa chỉ trang đã thay đổi.', // à relire

  // ── Page d'une porte d'entrée ──
  'porte.surtitre': 'Le Vivier du 47 · một cửa vào', // à relire
  'porte.desc': '{nom}, một cửa vào của Le Vivier du 47.', // à relire
  'porte.porteur': 'Do {porteur} phụ trách', // à relire
  'porte.statut.actif': 'Đang hoạt động', // à relire
  'porte.statut.projet': 'Đang chuẩn bị', // à relire
  'porte.site': 'Xem trang web ↗', // à relire
  'porte.page': 'Xem cửa vào này', // à relire
  'porte.fiches': 'Những con người', // à relire
  'porte.offres': 'Đề xuất của họ', // à relire
  'porte.vide': 'Chưa có ai chọn cửa vào này.', // à relire
  'porte.choisir': 'Mỗi người tự chọn các cửa vào trong hồ sơ của mình.', // à relire
  'porte.flux': 'Luồng dữ liệu của cửa vào này:', // à relire
  'porte.retour': '← Tất cả các cửa vào', // à relire
  'porte.introuvable.titre': 'Cửa vào này không được hiển thị', // à relire
  'porte.introuvable.txt': 'Có thể cửa vào đã đóng, hoặc địa chỉ trang đã thay đổi.', // à relire

  // ── Accueil ──
  'accueil.surtitre': 'Le Vivier du 47 · một công cụ làm việc chung của chúng ta', // à relire
  'accueil.h1.html': 'Le Vivier<br /><span class="hl">du 47</span>', // à relire
  'accueil.lead.html': 'Le Vivier du 47 tập hợp các đề xuất và dịch vụ của những người bạn của 47, để <b>hiểu nhau hơn</b> và cùng nhau tạo nên các dự án.', // à relire
  'accueil.txt1': 'Mỗi người đăng đề xuất dưới tên của chính mình, và cập nhật khi nào mình muốn.', // à relire
  'accueil.txt2': 'Ai cũng có thể xem để tìm một kỹ năng, đề nghị hợp tác hoặc cùng xây dựng một đề xuất chung.', // à relire
  'accueil.cta.amis': 'Gặp gỡ những người bạn', // à relire
  'accueil.cta.offres': 'Xem các đề xuất →', // à relire
  'accueil.mode.surtitre': 'Hướng dẫn sử dụng', // à relire
  'accueil.mode.h2': 'Hai cách sử dụng Le Vivier du 47', // à relire
  'accueil.partager.h3': '🫧 Bạn có đề xuất muốn chia sẻ', // à relire
  'accueil.partager.1.html': '<b>① Bắt đầu</b>: <a href="{commencer}">hồ sơ của bạn trong 2 phút, không cần tài khoản</a>.', // à relire
  'accueil.partager.2.html': '<b>② Đăng các đề xuất của bạn</b>, mỗi đề xuất 5 phút. Chúng hiển thị ngay, đúng như bạn đã viết.', // à relire
  'accueil.partager.3.html': '<b>③ Quay lại bất cứ lúc nào</b>: <a href="{modifier}">đường liên kết cá nhân</a> mở hồ sơ của bạn.', // à relire
  'accueil.partager.gain.html': '<b>Bạn nhận được gì:</b> những người bạn khác của 47 biết bạn làm được gì và có thể mời bạn tham gia dự án. Một người trong số họ, hoặc một tập thể, cũng có thể đề nghị giới thiệu đề xuất của bạn trên trang web của họ: việc này luôn được quyết định cùng bạn.', // à relire
  'accueil.chercher.h3': '🌊 Bạn đang tìm một kỹ năng hoặc đang xây dựng một dự án', // à relire
  'accueil.chercher.1.html': '<b>① Khám phá</b> <a href="{amis}">hồ sơ của những người bạn</a> (lọc theo kỹ năng, vai trò, lĩnh vực tâm huyết) hoặc <a href="{offres}">các đề xuất và dịch vụ</a>.', // à relire
  'accueil.chercher.2.html': '<b>② Liên hệ trực tiếp</b>: mỗi hồ sơ đều có cách liên hệ. Bạn viết thẳng cho người đó.', // à relire
  'accueil.chercher.3.html': '<b>③ Cùng nhau xây dựng dự án</b>: hãy tập hợp các đề xuất bổ trợ cho nhau và cùng giới thiệu, dưới tên tổ chức của một người trong nhóm. Bạn cũng có thể giới thiệu một số đề xuất trên trang web của riêng mình nhờ <a href="{portes}">luồng dữ liệu</a>: trước hết hãy chia sẻ ý định của bạn trên <a href="{slack}" rel="noopener">{canal}</a>, rồi thống nhất với những người có liên quan.', // à relire
  'accueil.chercher.gain.html': '<b>Bạn nhận được gì:</b> tiếp cận nhanh các kỹ năng của những người bạn của 47, do chính mỗi người tự mô tả.', // à relire
  'accueil.pilier1.h2': 'Mỗi người tự do đăng', // à relire
  'accueil.pilier1.html': 'Các đề xuất được đăng sẽ hiển thị trực tiếp. Khi cần, việc kiểm duyệt diễn ra sau khi đăng, và mỗi người có thể gỡ hồ sơ khi nào mình muốn. <a href="{intentions}">Cách chúng ta quản trị →</a>', // à relire
  'accueil.pilier2.h2': 'Đề xuất gần nhau, góc nhìn khác nhau', // à relire
  'accueil.pilier2.html': 'Nhiều người có thể đưa ra những đề xuất gần giống nhau. Mỗi hồ sơ trình bày lý do tồn tại và cách làm riêng của từng người, giúp bạn lựa chọn. <a href="{amis}">Gặp gỡ họ →</a>', // à relire
  'accueil.pilier3.h2': 'Giới thiệu đề xuất trên trang web của bạn', // à relire
  'accueil.pilier3.html': 'Le Vivier du 47 tập hợp các đề xuất mà không xếp hạng. Một luồng dữ liệu cho phép ai muốn đều có thể giới thiệu một số đề xuất trên trang web của riêng mình. Mỗi lần giới thiệu lại đều bắt đầu bằng việc chia sẻ ý định và được thực hiện với sự đồng ý của những người có liên quan. <a href="{portes}">Cách thực hiện →</a>', // à relire
  'accueil.slack.h2': 'Bạn chưa có mặt trên Slack của chúng ta?', // à relire
  'accueil.slack.txt': 'Việc chia sẻ ý định diễn ra trên kênh {canal}. Nếu bạn chưa có mặt ở đó, hãy tham gia tại đây.', // à relire
  'accueil.slack.bouton': 'Tham gia Slack ↗', // à relire
  // ── Langues du site ──
  'langue.label': 'Ngôn ngữ của trang', // à relire

  // ── Encart Officience (affiché en en, vi et id) ──
  'officience.surtitre': 'Những người bạn của Officience', // à relire
  'officience.titre': 'Chào mừng những người bạn của Officience.', // à relire
  'officience.txt': 'Phiên bản này của Le Vivier du 47 dành cho những người bạn của Officience tại Việt Nam và Indonesia, đang làm việc cùng Duc Ha Duong và Ludo Odier. Bạn có thể đăng các đề xuất của mình, và của Officience, bằng ngôn ngữ của bạn, và khám phá đề xuất của những người bạn của 47 tại Paris.', // à relire
  'officience.commencer': 'Bắt đầu', // à relire
  'officience.offres': 'Xem các đề xuất', // à relire

  // ── Page introuvable ──
  'p404.titre': 'Không tìm thấy trang', // à relire
  'p404.desc': 'Trang này không tồn tại, hoặc không còn nữa.', // à relire
  'p404.txt': 'Trang bạn đang tìm đã được chuyển đi hoặc không tồn tại.', // à relire
  'p404.accueil': 'Về trang chủ', // à relire
  'p404.offres': 'Xem các đề xuất →', // à relire

  // ── /intentions ──
  'intentions.titre': 'Quản trị', // à relire
  'intentions.desc': 'Chia sẻ ý định: cách đăng đề xuất trong Le Vivier du 47, cách giới thiệu lại chúng trên một trang web khác, cách rút lui.', // à relire
  'intentions.surtitre': 'Quản trị · chia sẻ ý định', // à relire
  'intentions.h1': 'Chia sẻ ý định', // à relire
  'intentions.lead.html': 'Trong Le Vivier du 47, mỗi người tự do đăng. Những gì liên quan đến cả nhóm thì đi qua bước <b>chia sẻ ý định</b>, trên kênh <a href="{slack}" rel="noopener">{canal}</a>. Đây là cách chúng ta thường cùng nhau quyết định: ai cũng có thể đặt câu hỏi, gợi ý cải thiện hoặc nêu ý kiến phản đối.', // à relire
  'intentions.deposer.h2': 'Đăng đề xuất của bạn', // à relire
  'intentions.deposer.txt': 'Các đề xuất của bạn hiển thị trực tiếp trong Le Vivier du 47, đúng như bạn đã viết. Bạn có thể báo tin mình đã đến trên kênh: những người bạn khác của 47 sẽ biết bạn có mặt.', // à relire
  'intentions.reprendre.h2': 'Giới thiệu đề xuất trên trang web của bạn', // à relire
  'intentions.reprendre.html': 'Một tập thể, một tổ chức hoặc một cá nhân muốn giới thiệu một số đề xuất trên trang web của riêng mình sẽ chia sẻ ý định trên kênh, rồi thống nhất với <b>những người có liên quan</b>. <a href="{portes}">Cách thực hiện →</a>', // à relire
  'intentions.retirer.h2': 'Rút lui', // à relire
  'intentions.retirer.html': 'Mỗi người luôn giữ quyền chủ động: <a href="{modifier}">đường liên kết cá nhân</a> mở hồ sơ và các đề xuất của bạn, để sửa hoặc gỡ bất cứ lúc nào.', // à relire
  'intentions.bouton': 'Chia sẻ ý định của tôi trên {canal}', // à relire
  'intentions.rejoindre': 'Bạn chưa có mặt trên Slack? Hãy tham gia ↗', // à relire
  'intentions.registre.h2': 'Các ý định đã chia sẻ', // à relire
  'intentions.registre.txt': 'Sổ ghi các ý định liên quan đến Le Vivier du 47.', // à relire
  'intentions.fil': 'chuỗi thảo luận trên Slack ↗', // à relire

  // ── /portes ──
  'portes.titre': 'Giới thiệu lại đề xuất', // à relire
  'portes.desc': 'Các cửa vào của Le Vivier du 47: cách giới thiệu một số đề xuất trên trang web của riêng mình, với sự đồng ý của người đăng.', // à relire
  'portes.surtitre': 'Le Vivier du 47 · các cửa vào', // à relire
  'portes.h1': 'Giới thiệu đề xuất trên trang web của bạn', // à relire
  'portes.intro': 'Le Vivier du 47 tập hợp các đề xuất mà không xếp hạng. Một tập thể, một tổ chức hoặc một cá nhân có thể giới thiệu một số đề xuất trên trang web của riêng mình, theo cách chọn lọc và trình bày riêng. Mỗi trang web như vậy là một cửa vào dẫn đến Le Vivier du 47.', // à relire
  'portes.exemple': 'Ví dụ, một tập thể muốn làm việc với ba người sẽ chia sẻ ý định giới thiệu đề xuất của họ trên trang web của mình, rồi thống nhất với ba người đó.', // à relire
  'portes.regle.html': '<b>Mỗi lần giới thiệu lại đều được quyết định cùng người đăng.</b> Việc này bắt đầu bằng một lần <a href="{intentions}">chia sẻ ý định</a> trên {canal}, rồi được thực hiện với sự đồng ý của từng người có đề xuất được giới thiệu lại.', // à relire
  'portes.liste.h2': 'Các cửa vào', // à relire
  'portes.voirSite': 'xem trang web ↗', // à relire
  'portes.flux.h2': 'Luồng dữ liệu', // à relire
  'portes.flux.intro': 'Le Vivier du 47 cung cấp một luồng JSON chỉ đọc, dùng được mà không cần quyền truy cập Airtable hay khóa. Luồng này chứa những gì mỗi người đã chọn hiển thị: các hồ sơ và đề xuất đang hiển thị, e-mail chỉ khi người đó đồng ý. Ai biết địa chỉ đều đọc được luồng này: sự đồng ý của mỗi người dựa trên cách làm đã nêu ở trên.', // à relire
  'portes.flux.offres': 'Các đề xuất đang hiển thị. Các trường:', // à relire
  'portes.flux.amis': 'Các hồ sơ đang hiển thị. Các trường:', // à relire
  'portes.flux.porte': 'Trên cả hai địa chỉ, chỉ giữ lại những người gắn với một cửa vào, cùng các đề xuất của họ. Ví dụ:', // à relire
  'portes.flux.notes.html': '<code>langue</code> và <code>langues</code> là các mã (<code>fr</code>, <code>en</code>, <code>vi</code>, <code>id</code>). <code>amiId</code> nối một đề xuất với một hồ sơ; tên cũ <code>membreId</code> vẫn được cung cấp thêm một phiên bản nữa, rồi sẽ biến mất. Địa chỉ cũ <code>/api/membres.json</code> chuyển hướng đến <code>/api/amis.json</code>, nơi danh sách từ nay có tên là <code>amis</code>.', // à relire
  'portes.flux.cache': 'Bộ nhớ đệm ngắn (60 giây): các đề xuất mới đăng hiển thị mà không cần triển khai lại. Khi dùng luồng này, bạn cam kết theo cách làm sau: chia sẻ ý định, có sự đồng ý của người đăng, gỡ xuống ngay khi được yêu cầu.', // à relire

  // ── Les coulisses (lot 6) : titres et e-mail ; le reste de la page est en français ──
  'coulisses.titre': 'Hậu trường', // à relire
  'coulisses.desc': 'Le Vivier du 47 vận hành thế nào: ai chăm sóc, có những gì, ai đọc, các bản dịch đang ở đâu.', // à relire
  'coulisses.surtitre': 'Le Vivier du 47 · Hậu trường', // à relire
  'coulisses.enFrancais': 'Trang này được viết bằng tiếng Pháp.', // à relire
  'coulisses.chiffres.h2': 'Các con số', // à relire
  'coulisses.qui.h2': 'Ai chăm sóc', // à relire
  'coulisses.portes.h2': 'Các cửa vào', // à relire
  'coulisses.traductions.h2': 'Các bản dịch', // à relire
  'coulisses.journal.h2': 'Những thay đổi', // à relire
  'coulisses.sante.h2': 'Tình trạng của công cụ', // à relire
  'email.relecture.objet': 'Đọc lại các bản dịch của Le Vivier du 47', // à relire
  'email.relecture.corps1': 'Cảm ơn bạn đã nhận đọc lại các bản dịch của Le Vivier du 47. Đây là tài liệu cần đọc lại:', // à relire
  'email.relecture.corps2': 'Nếu tài liệu chưa mở được, chúng tôi sẽ sớm cấp quyền truy cập cho địa chỉ e-mail này.', // à relire
  'email.relecture.sansDoc': 'Cảm ơn bạn đã nhận đọc lại các bản dịch của Le Vivier du 47. Chúng tôi sẽ sớm gửi tài liệu cần đọc lại đến địa chỉ e-mail này.', // à relire
};
