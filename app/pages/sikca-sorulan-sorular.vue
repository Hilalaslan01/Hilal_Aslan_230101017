<script setup lang="ts">
const questions = [
  ['Nasıl sipariş verebilirim?', 'Fresh Scarfs koleksiyonundan beğendiğiniz şal, eşarp ve aksesuarları sepetinize ekledikten sonra, "Sepeti Onayla" adımını takip ederek adres ve ödeme bilgilerinizi girip siparişinizi kolayca tamamlayabilirsiniz. Dilerseniz üye olarak sipariş takibinizi panelinizden yapabilir, dilerseniz üye olmadan hızlıca alışverişinizi gerçekleştirebilirsiniz.'],
  ['Üye olmadan sipariş verebilir miyim?', 'Evet, sitemizde üyelik zorunluluğu bulunmamaktadır. Alışverişinizi "Misafir Kullanıcı" olarak tamamlayabilir, siparişinize dair tüm bilgilendirmeleri e-posta ve SMS üzerinden takip edebilirsiniz.'],
  ['Alışverişimi tamamlarken hata alırsam ne yapmalıyım?', 'Ödeme veya onay aşamasında bir hata ile karşılaşırsanız; öncelikle internet bağlantınızı ve kart bilgilerinizi kontrol etmenizi öneririz. Sorun devam ederse farklı bir tarayıcıdan deneyebilir ya da işleminize dair ekran görüntüsü ile müşteri hizmetlerimiz üzerinden bizimle iletişime geçebilirsiniz.'],
  ['Stoğu tükenen ürünler tekrar satışta olduğunda nasıl haberdar olurum?', 'Beğendiğiniz ürünün stoğu tükendiyse, ürün sayfasındaki "Gelince Haber Ver" butonuna tıklayarak e-posta adresinizi bırakabilirsiniz. İlgili renk veya model yeniden stoklarımıza girdiğinde tarafınıza otomatik bilgilendirme yapılacaktır.'],
  ['Sepetimdeki ürünler tükenir mi?', 'Ürünlerin sepetinize eklenmesi stok rezervasyonu sağlamamaktadır. Tasarımlarımız yüksek talep görebildiği için siparişinizi tamamlayana kadar ürün başkası tarafından satın alınabilir.'],
  ['Sitedeki renkler ile gerçek ürün arasında ton farkı olur mu?', 'Stüdyo çekimlerinde kullanılan profesyonel ışıklar ve kullandığınız ekranın parlaklık ve renk ayarları nedeniyle ürün renklerinde çok az ton farkı oluşabilmektedir. Tasarımlarımızın renkleri en doğal haline en yakın şekilde görsellerimize yansıtılmaktadır.'],
  ['Toptan satışınız var mı?', 'Fresh Scarfs koleksiyonları yalnızca resmi online mağazamız ve yetkili satış noktalarımız üzerinden perakende olarak sunulmaktadır. Toptan satışımız bulunmamaktadır.'],
  ['Şal / Eşarplarınız kayma yapar mı?', 'Koleksiyonumuzda yer alan Medine ipeği, bambu, pamuk-keten ve modal gibi farklı kumaş türleri doğal dokuları sayesinde gün boyu formunu korur ve kolay kayma yapmaz. Daha dökümlü ve yumuşak dokulu modellerimizde ise duruşu sabitlemek adına bone ve şal mıknatısı kullanılması tavsiye edilir.'],
  ['Ürünler iç gösterir mi?', 'Kumaş yapısına ve renk tonuna bağlı olarak ince ve yazlık tasarımlarımızda hafif bir geçirgenlik oluşabilir. Özellikle açık tonlu ve ince dokulu modellerimizde, kıyafetinizle uyumlu bir bone kullanarak tam kapatıcılık elde edebilirsiniz.'],
  ['Ürün ölçüleri nedir?', 'Koleksiyonumuzdaki tüm şal ve eşarp modellerinin en ve boy ölçüleri, ilgili ürünün detay sayfasında yer alan "Ürün Açıklaması" veya "Özellikler" bölümünde ayrıntılı olarak belirtilmektedir.'],
  ['İğne veya mıknatıs kullanımı kumaşa zarar verir mi?', 'Klasik sivri uçlu iğneler zamanla hassas dokulu kumaşlarda iplik çekilmelerine ve küçük deliklere yol açabilir. Ürünlerinizin formunu ve dokusunu uzun süre ilk günkü gibi korumak için iğne yerine kumaşa zarar vermeyen şal mıknatısları veya klipsler kullanmanızı öneririz.'],
  ['Şal ve eşarplarımı nasıl yıkamalıyım?', 'Her kumaş türünün bakım ve temizlik ihtiyacı farklıdır. Ürünlerinizin dokusunu ve rengini korumak için satın aldığınız ürünün sayfasında yer alan "Yıkama Talimatı" bölümünü inceleyebilir veya ürün etiketindeki yıkama sembollerini takip edebilirsiniz.'],
  ['Siparişim ne zaman kargoya verilir?', 'Siparişleriniz özenle paketlenerek ortalama 1-5 iş günü içerisinde anlaşmalı kargo firmalarımıza teslim edilmektedir. Kampanya dönemlerinde bu sürede kısa süreli yoğunluklar yaşanabilir.'],
  ['Siparişim ne zaman teslim edilir?', 'Kargoya teslim edilen paketleriniz, bulunduğunuz il ve ilçeye bağlı olarak kargo firması tarafından ortalama 1-3 iş günü içerisinde adresinize ulaştırılır.'],
  ['Kargo ücretleri nelerdir?', 'Fresh Scarfs’tan yapacağınız 1.500 TL ve üzeri tüm alışverişlerde kargo ücretsizdir. 1.500 TL altındaki siparişlerinizde ise standart kargo ücreti 95 TL’dir.'],
  ['Kargo şubesinden teslim aldığım sipariş için kargo ücreti öder miyim?', 'Sipariş aşamasında ödenen standart kargo ücreti dışında, paketinizi kargo şubesinden teslim alırken ek bir ücret ödemeniz gerekmez.'],
  ['Kargomu teslim alırken nelere dikkat etmeliyim?', 'Siparişinizi teslim alırken kargo paketinde ezilme, yırtılma veya açılma olup olmadığını kontrol etmenizi rica ederiz. Pakette bir hasar bulunması halinde kargo görevlisine "Hasar Tespit Tutanağı" tutturarak ürünü teslim almamanız gerekmektedir.'],
  ['Kargomu şubeden teslim alabilir miyim?', 'Evet, kargo takip numaranız oluştuktan sonra ilgili kargo firması ile iletişime geçerek paketinizi bağlı bulunduğunuz şubeden teslim alabilirsiniz.'],
  ['Resmi tatil günlerinde teslimat yapılıyor mu?', 'Pazar günleri ve resmi tatil dönemlerinde kargo firmaları çalışmadığı için teslimat yapılmamaktadır. Takip eden ilk iş gününde dağıtım süreci devam eder.'],
  ['Hangi kargo firmalarıyla çalışıyorsunuz?', 'Siparişleriniz güvenli ve hızlı teslimat amacıyla Kargola Taşımacılık (Aras Kargo, HepsiJET), DHL Kargo ve Yurtiçi Kargo güvencesiyle adresinize ulaştırılmaktadır.'],
  ['Siparişimi nasıl takip ederim?', 'Siparişiniz kargoya verildiğinde tarafınıza SMS ve e-posta yoluyla kargo takip linki iletilmektedir. Ayrıca sitemize üye girişi yaparak "Hesabım > Siparişlerim" sekmesinden kargo durumunuzu anlık olarak takip edebilirsiniz.'],
  ['İade politika ve prosedürleriniz nelerdir?', 'Satın aldığınız ürünleri; kullanılmamış, etiketleri sökülmemiş, tekrar satılabilirlik özelliğini kaybetmemiş ve orijinal ambalajı bozulmamış olması kaydıyla yasal süreler içerisinde iade edebilirsiniz.'],
  ['İade işlemini nasıl yapabilirim?', 'Sitemizdeki "İade Paneli" üzerinden veya hesabınızdaki "Siparişlerim" alanından iade talebi oluşturarak anlaşmalı kargo iade kodunuzu alabilirsiniz. Ürünü orijinal ambalajı ile birlikte iade kodunu belirterek kargoya teslim etmeniz yeterlidir.'],
  ['İade kargo masraflarını ben mi ödeyeceğim?', 'Anlaşmalı kargo firmalarımız ve size özel oluşturulan iade kodu ile gönderilen iadelerde kargo ücreti tarafımızdan karşılanmaktadır.'],
  ['İade işlemlerinde kesinti gerçekleşiyor mu?', 'İade edilen ürünlerin tam ücreti tarafınıza geri ödenir. Sadece sipariş oluşturulurken tercih edildiyse, kargo firması tarafından sunulan kapıda ödeme hizmet bedeli (42 TL) iade kapsamına dahil edilmemektedir.'],
  ['Ürün değişimi yapıyor musunuz?', 'Satın aldığınız ürünlerde renk veya model değişimi imkanı sunulmaktadır. Değişim taleplerinizi iade paneli üzerinden belirtebilirsiniz.'],
  ['İade süresi kaç gündür?', 'Siparişinizi teslim aldığınız günden itibaren 14 gün içerisinde iade hakkınızı kullanabilirsiniz.'],
  ['İade ettiğim ürünün ücret geri ödemesi ne zaman hesabıma yansır?', 'İade ettiğiniz ürünler depomuza ulaşıp kalite kontrol sürecinden geçtikten sonra ödemeniz ortalama 2-10 iş günü içerisinde kartınıza veya hesabınıza yansıtılır.'],
  ['Hangi ürünlerde iade / değişim kabul edilmemektedir?', 'Hijyen ve kişisel kullanım koşulları gereği; ambalajı açılmış, denenmiş veya hijyen koruma bandı/mühürü bozulmuş bone, iğne, mıknatıs ve tekstil aksesuarı ürün grubunda iade ve değişim kabul edilmemektedir.'],
  ['Parfüm veya makyaj lekesi olan ürünler iade edilebilir mi?', 'Denenme esnasında üzerinde fondöten, pudra veya makyaj lekesi oluşan ya da yoğun parfüm/deterjan kokusu sinen ürünler tekrar satışa uygunluğunu kaybettiği için iade ve değişim kapsamı dışındadır.'],
  ['İğne takılmış veya yapısı bozulmuş ürünler iade alınır mı?', 'İğne takılması sonucu kumaş dokusu zedelenmiş, ipliği çekilmiş, formu bozulmuş veya yıkanmış ürünlerin iadesi kabul edilmemektedir.']
] as const
</script>

<template>
  <section class="content-page">
    <h1>Sık Sorulan Sorular</h1>
    <details v-for="[question, answer] in questions" :key="question"><summary>{{ question }}</summary><p>{{ answer }}</p></details>
  </section>
</template>
