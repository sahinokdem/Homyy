import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';

function Section({ number, title, children }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-bold text-ink sm:text-xl">
        <span className="text-brand">{number}.</span> {title}
      </h2>
      <div className="mt-3 space-y-3 text-sm leading-7 text-muted sm:text-base sm:leading-8">
        {children}
      </div>
    </section>
  );
}

function List({ items }) {
  return (
    <ul className="mt-2 space-y-2 pl-1">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-line pb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-muted">
          <FileText className="h-4 w-4 text-brand" />
          Yasal Bilgilendirme
        </div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Kullanıcı Sözleşmesi
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
          İşbu Kullanıcı (Üyelik) Sözleşmesi, Homyy platformuna üye olan kullanıcılar ile Homyy
          arasındaki karşılıklı hak ve yükümlülükleri düzenler. Platforma üye olarak veya
          hizmetlerden yararlanarak aşağıdaki koşulları okuduğunuzu, anladığınızı ve kabul
          ettiğinizi beyan edersiniz.
        </p>
        <p className="mt-4 text-xs text-muted">Son güncelleme: 29 Temmuz 2026</p>
      </header>

      <Section number="1" title="Taraflar ve Tanımlar">
        <p>
          İşbu Sözleşme; bir tarafta Homyy platformunu işleten{' '}
          <strong className="text-ink">Şahin Ökdem (Homyy Platformu)</strong> &mdash; Muğla /
          Türkiye, sahinokdem@gmail.com &mdash; (&ldquo;Homyy&rdquo; veya &ldquo;Platform&rdquo;)
          ile diğer tarafta Platforma üye olan gerçek veya tüzel kişi (&ldquo;Kullanıcı&rdquo;)
          arasında elektronik ortamda kurulmuştur.
        </p>
        <List
          items={[
            <>
              <strong className="text-ink">Platform:</strong> Homyy&rsquo;nin web ve mobil uyumlu
              arayüzleri üzerinden sunduğu ilan yayınlama, arama, başvuru ve mesajlaşma hizmetlerinin
              tamamı.
            </>,
            <>
              <strong className="text-ink">Öğrenci Kullanıcı:</strong> Konut/oda aramak, ev arkadaşı
              bulmak veya bu amaçla ilan vermek üzere kayıt olan kullanıcı.
            </>,
            <>
              <strong className="text-ink">Ev Sahibi Kullanıcı:</strong> Maliki veya kullanım hakkı
              sahibi olduğu taşınmazı kiraya vermek amacıyla ilan yayınlayan kullanıcı.
            </>,
            <>
              <strong className="text-ink">İlan:</strong> Kullanıcı tarafından oluşturulan, taşınmaza
              ilişkin görsel ve metinsel içeriklerin tamamı.
            </>,
          ]}
        />
      </Section>

      <Section number="2" title="Sözleşmenin Konusu ve Kapsamı">
        <p>
          İşbu Sözleşme&rsquo;nin konusu, Platform üzerinden sunulan hizmetlerin kullanım
          koşullarının, tarafların hak ve yükümlülüklerinin belirlenmesidir. Kullanıcı, Platformda
          yayımlanan kullanım kuralları, gizlilik politikası ve{' '}
          <Link to="/kvkk" className="font-semibold text-brand hover:underline">
            KVKK Aydınlatma Metni
          </Link>{' '}
          dâhil tüm beyanların işbu Sözleşme&rsquo;nin ayrılmaz parçası olduğunu kabul eder.
        </p>
      </Section>

      <Section number="3" title="Hizmetlerin Kapsamı ve Homyy'nin Rolü">
        <p>
          Homyy, kiralık konut ve ev arkadaşı arayan öğrenciler ile ev sahiplerini bir araya getiren{' '}
          <strong className="text-ink">aracı bir ilan platformudur</strong>. Homyy;
        </p>
        <List
          items={[
            'Kullanıcıların ilan yayınlamasına, ilanları aramasına ve filtrelemesine imkân tanır,',
            'İlanlara başvuru yapılmasını ve başvuruların ilan sahibine iletilmesini sağlar,',
            'Kullanıcılar arasında platform içi mesajlaşma altyapısı sunar,',
            'Kullanıcıların birbirlerini değerlendirebilmesi için puanlama ve yorum sistemi işletir.',
          ]}
        />
        <p className="mt-4 rounded-xl border border-line bg-surface p-5 text-sm leading-7">
          <strong className="text-ink">Önemli:</strong> Homyy; kiralama işleminin tarafı, emlakçı,
          komisyoncu, kefil, garantör, taşıyıcı veya ödeme kuruluşu <strong className="text-ink">değildir</strong>.
          Kira sözleşmesi doğrudan Ev Sahibi Kullanıcı ile Öğrenci Kullanıcı arasında kurulur.
          Homyy, taşınmazın mevcut durumu, ilan içeriğinin doğruluğu veya tarafların sözleşmesel
          yükümlülüklerini yerine getirip getirmediği konusunda taraf sıfatına sahip değildir.
        </p>
      </Section>

      <Section number="4" title="Üyelik Koşulları">
        <p>
          Platforma üye olabilmek için 18 yaşını doldurmuş ve fiil ehliyetine sahip olmak gerekir.
          Üyelik başvurusu sırasında verilen bilgilerin doğru, güncel ve eksiksiz olması
          Kullanıcı&rsquo;nın sorumluluğundadır.
        </p>
        <List
          items={[
            'Her kullanıcı yalnızca bir hesap açabilir; çoklu veya sahte hesap açılması yasaktır.',
            'Hesap bilgilerinin ve şifrenin gizliliğinin korunması Kullanıcı’ya aittir; hesap üzerinden gerçekleştirilen tüm işlemlerden Kullanıcı sorumludur.',
            'Yetkisiz bir erişimden şüphelenilmesi hâlinde derhâl Homyy’ye bildirim yapılmalıdır.',
            'Üyelik hakkı kişiseldir; devredilemez, satılamaz veya üçüncü kişilerin kullanımına açılamaz.',
          ]}
        />
      </Section>

      <Section number="5" title="Kullanıcı Yükümlülükleri">
        <p>Kullanıcı, Platformu kullanırken aşağıdaki kurallara uymayı kabul ve taahhüt eder:</p>
        <List
          items={[
            <>
              <strong className="text-ink">Sahte ilan vermeme:</strong> Kullanıcı, gerçekte var
              olmayan, üzerinde tasarruf yetkisi bulunmayan, hâlihazırda kiralanmış ya da bilgileri
              gerçeğe aykırı taşınmazlara ilişkin ilan yayınlamayacağını kabul eder. İlanda yer alan
              fiyat, konum, oda sayısı, metrekare, aidat ve depozito bilgileri gerçeğe uygun olmalıdır.
            </>,
            <>
              <strong className="text-ink">Görsel doğruluğu:</strong> İlana yüklenen fotoğraflar
              yalnızca ilana konu taşınmaza ait olmalı, internetten alınmış, başka bir taşınmaza ait
              veya üçüncü kişilerin fikri mülkiyet haklarını ihlal eden görseller kullanılmamalıdır.
            </>,
            <>
              <strong className="text-ink">Hukuka uygunluk:</strong> Kullanıcı, ilgili tüm mevzuata
              (Türk Borçlar Kanunu&rsquo;nun kira hükümleri, vergi mevzuatı ve konut kiralamaya
              ilişkin düzenlemeler dâhil) uymakla yükümlüdür.
            </>,
            <>
              <strong className="text-ink">Ayrımcılık yasağı:</strong> İlan ve mesajlarda dil, ırk,
              renk, cinsiyet, engellilik, siyasi düşünce, inanç veya mezhep temelinde ayrımcılık
              içeren ifadeler kullanılamaz.
            </>,
            <>
              <strong className="text-ink">İletişim kuralları:</strong> Diğer kullanıcılara yönelik
              hakaret, taciz, tehdit, spam, reklam veya zincirleme mesaj gönderimi yasaktır.
            </>,
            <>
              <strong className="text-ink">Platform dışına yönlendirme:</strong> Dolandırıcılık
              riskini artıracak şekilde, taşınmazı görmeden ödeme (kapora, depozito, rezervasyon
              bedeli) talep edilmesi ve kullanıcıların bu amaçla platform dışına yönlendirilmesi
              kesinlikle yasaktır.
            </>,
            <>
              <strong className="text-ink">Teknik bütünlük:</strong> Platformun kaynak koduna,
              veri tabanına veya API&rsquo;lerine yetkisiz erişim, otomatik veri toplama (scraping),
              tersine mühendislik, hizmeti aksatmaya yönelik yük oluşturma ve güvenlik önlemlerini
              atlatma girişimleri yasaktır.
            </>,
            <>
              <strong className="text-ink">Üçüncü kişi verileri:</strong> Kullanıcı, kendisine ait
              olmayan kişisel verileri ilgili kişinin rızası olmaksızın Platformda paylaşamaz.
            </>,
          ]}
        />
      </Section>

      <Section number="6" title="İçerik ve Fikri Mülkiyet Hakları">
        <p>
          Kullanıcı tarafından yüklenen içeriklerin (metin, fotoğraf, açıklama) tüm hukuki
          sorumluluğu içeriği yükleyen Kullanıcı&rsquo;ya aittir. Kullanıcı, bu içerikleri Platformda
          yayınlanması, listelenmesi ve tanıtım amacıyla kullanılması için Homyy&rsquo;ye münhasır
          olmayan, ücretsiz ve dünya çapında geçerli bir kullanım lisansı verdiğini kabul eder.
        </p>
        <p>
          Platformun tasarımı, yazılımı, arayüzü, veri tabanı, logosu ve markası dâhil tüm unsurlar
          üzerindeki fikri mülkiyet hakları Homyy&rsquo;ye aittir ve izinsiz kopyalanamaz,
          çoğaltılamaz veya ticari amaçla kullanılamaz.
        </p>
      </Section>

      <Section number="7" title="Sorumluluğun Sınırlandırılması ve Reddi">
        <p>
          Homyy, kullanıcıların oluşturduğu içerikleri önceden denetlemekle yükümlü değildir ve
          5651 sayılı Kanun kapsamında &ldquo;yer sağlayıcı&rdquo; konumundadır. Bu kapsamda:
        </p>
        <List
          items={[
            'İlanların doğruluğu, güncelliği ve hukuka uygunluğu ilan sahibinin sorumluluğundadır; Homyy bu hususlarda herhangi bir garanti vermez.',
            'Kullanıcılar arasında kurulan kira ilişkisinden, kira bedelinin ödenmemesinden, depozitonun iadesinden veya taşınmazın ayıplarından Homyy sorumlu tutulamaz.',
            'Kullanıcıların birbirlerine verdiği doğrudan veya dolaylı zararlardan, kâr kaybı ve manevi zararlardan Homyy sorumlu değildir.',
            'Platform "olduğu gibi" sunulmakta olup, kesintisiz veya hatasız çalışacağı taahhüt edilmez. Bakım, güncelleme, siber saldırı veya mücbir sebep hâllerinde hizmette geçici kesintiler yaşanabilir.',
            'Platformdan üçüncü taraf sitelere verilen bağlantıların içeriğinden Homyy sorumlu değildir.',
          ]}
        />
        <p className="mt-4 rounded-xl border border-line bg-surface p-5 text-sm leading-7">
          <strong className="text-ink">Güvenlik uyarısı:</strong> Taşınmazı yerinde görmeden ve
          ilan sahibinin kimliğini doğrulamadan hiçbir şekilde kapora, depozito veya ön ödeme
          yapmayınız. Şüpheli bir ilan veya kullanıcı ile karşılaşmanız hâlinde durumu{' '}
          <strong className="text-ink">sahinokdem@gmail.com</strong> adresi üzerinden Homyy&rsquo;ye
          bildiriniz.
        </p>
      </Section>

      <Section number="8" title="İhlal Hâlinde Uygulanacak Yaptırımlar">
        <p>
          Homyy, işbu Sözleşme&rsquo;ye veya yürürlükteki mevzuata aykırılık tespit etmesi ya da bu
          yönde ciddi bir şüphe oluşması hâlinde; ilgili ilanı yayından kaldırma, kullanıcının
          hesabını geçici olarak askıya alma veya kalıcı olarak kapatma hakkını saklı tutar. Bu
          durumda Kullanıcı, herhangi bir tazminat talebinde bulunamaz. Homyy&rsquo;nin uğradığı
          zararlara ilişkin rücu hakkı saklıdır.
        </p>
      </Section>

      <Section number="9" title="Kişisel Verilerin Korunması">
        <p>
          Kullanıcı&rsquo;ya ait kişisel veriler, 6698 sayılı Kanun ve ilgili mevzuata uygun olarak
          işlenir. Verilerin hangi amaçlarla işlendiği, kimlere aktarılabileceği ve ilgili kişi
          hakları için{' '}
          <Link to="/kvkk" className="font-semibold text-brand hover:underline">
            KVKK Aydınlatma Metni
          </Link>{' '}
          incelenmelidir.
        </p>
      </Section>

      <Section number="10" title="Sözleşmenin Süresi ve Feshi">
        <p>
          İşbu Sözleşme, Kullanıcı&rsquo;nın üyelik kaydını tamamlaması ile süresiz olarak yürürlüğe
          girer. Kullanıcı, dilediği zaman hesabını kapatarak Sözleşme&rsquo;yi feshedebilir. Homyy,
          Sözleşme&rsquo;ye aykırılık hâlinde üyeliği derhâl, diğer hâllerde makul bir bildirim
          süresi vererek sona erdirebilir. Fesih hâlinde tarafların doğmuş hak ve alacakları saklı
          kalır.
        </p>
      </Section>

      <Section number="11" title="Sözleşme Değişiklikleri">
        <p>
          Homyy, işbu Sözleşme hükümlerini dilediği zaman güncelleyebilir. Güncel metin bu sayfada
          yayımlandığı anda yürürlüğe girer. Kullanıcı&rsquo;nın değişikliklerden sonra Platformu
          kullanmaya devam etmesi, güncel koşulları kabul ettiği anlamına gelir.
        </p>
      </Section>

      <Section number="12" title="İletişim, Destek ve Şikâyet Bildirimleri">
        <p>
          Sözleşme kapsamındaki her türlü soru, destek talebi, içerik şikâyeti ve ihlal bildirimi
          için Homyy&rsquo;ye <strong className="text-ink">sahinokdem@gmail.com</strong> adresinden
          ulaşabilirsiniz. Bildirimlerinizde ilgili ilanın bağlantısı, kullanıcı adı ve talebinize
          ilişkin açıklamanın yer alması, sürecin hızlı sonuçlandırılması bakımından önemlidir.
        </p>
        <p>
          Kullanıcı&rsquo;ya yapılacak bildirimler, üyelik kaydı sırasında beyan edilen e-posta
          adresine veya platform içi bildirimler yoluyla yapılır. Kullanıcı, iletişim bilgilerini
          güncel tutmakla yükümlüdür.
        </p>
      </Section>

      <Section number="13" title="Uyuşmazlıkların Çözümü ve Yetkili Merci">
        <p>
          İşbu Sözleşme&rsquo;nin uygulanmasında Türk Hukuku uygulanır. Sözleşme&rsquo;den doğabilecek
          uyuşmazlıkların çözümünde İzmir Mahkemeleri ve İcra Daireleri yetkilidir. Tüketici
          sıfatını haiz Kullanıcılar bakımından, ilgili parasal sınırlar dâhilinde Tüketici Hakem
          Heyetleri ve Tüketici Mahkemeleri&rsquo;ne başvuru hakkı saklıdır.
        </p>
        <p>
          Taraflar, Platform kayıtlarının, sunucu ve veri tabanı log kayıtlarının HMK m. 193
          anlamında kesin delil niteliğinde olduğunu kabul eder.
        </p>
      </Section>

      <div className="mt-12 border-t border-line pt-4 text-muted">
        <p className="mt-8 text-sm">Verilerinizin nasıl işlendiğini öğrenmek ister misiniz? <Link to="/kvkk" className="text-brand hover:underline">KVKK Aydınlatma Metni’ni okuyun →</Link></p>
      </div>
    </main>
  );
}
