import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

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

export default function KVKKPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b border-line pb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-muted">
          <ShieldCheck className="h-4 w-4 text-brand" />
          Kişisel Verilerin Korunması
        </div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          KVKK Aydınlatma Metni
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
          6698 sayılı Kişisel Verilerin Korunması Kanunu&rsquo;nun (&ldquo;KVKK&rdquo;) 10. maddesi ile
          Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ
          uyarınca, Homyy platformu üzerinden işlenen kişisel verilerinize ilişkin olarak sizleri
          bilgilendirmek amacıyla hazırlanmıştır.
        </p>
        <p className="mt-4 text-xs text-muted">Son güncelleme: 29 Temmuz 2026</p>
      </header>

      <Section number="1" title="Veri Sorumlusu">
        <p>
          KVKK uyarınca kişisel verileriniz; veri sorumlusu sıfatıyla{' '}
          <strong className="text-ink">Şahin Ökdem (Homyy Platformu)</strong>{' '}
          (&ldquo;Homyy&rdquo; veya &ldquo;Platform&rdquo;) tarafından aşağıda açıklanan kapsamda
          işlenebilecektir.
        </p>
        <p>
          Homyy; öğrencilerin ve ev sahiplerinin kiralık konut, oda ve ev arkadaşı ilanlarını
          yayınlayabildiği, ilanlara başvuru yapabildiği ve platform içi mesajlaşma yoluyla
          iletişim kurabildiği çevrim içi bir ilan ve eşleştirme platformudur.
        </p>
        <div className="mt-4 rounded-xl border border-line bg-surface p-5 text-sm leading-7">
          <p className="font-semibold text-ink">İletişim Bilgileri</p>
          <p className="mt-1">Veri Sorumlusu: Şahin Ökdem (Homyy Platformu)</p>
          <p>İletişim Adresi: Muğla / Türkiye</p>
          <p>E-posta: sahinokdem@gmail.com</p>
          <p>Başvuru Kanalı: Platform üzerindeki destek kanalları veya yukarıdaki e-posta adresi</p>
        </div>
      </Section>

      <Section number="2" title="İşlenen Kişisel Verileriniz">
        <p>
          Platformu kullanım şeklinize (öğrenci veya ev sahibi olarak kayıt olmanız, ilan
          yayınlamanız, başvuru yapmanız) göre aşağıdaki kişisel verileriniz işlenmektedir:
        </p>
        <List
          items={[
            <>
              <strong className="text-ink">Kimlik Verileri:</strong> Ad, soyad ve profilinizde
              paylaşmayı tercih ettiğiniz diğer tanıtıcı bilgiler.
            </>,
            <>
              <strong className="text-ink">İletişim Verileri:</strong> E-posta adresi, cep telefonu
              numarası.
            </>,
            <>
              <strong className="text-ink">Eğitim Verileri:</strong> Öğrenci kullanıcılar bakımından
              isteğe bağlı olarak beyan edilen üniversite bilgisi.
            </>,
            <>
              <strong className="text-ink">Müşteri İşlem Verileri:</strong> Üyelik kayıtları, oluşturduğunuz
              ilanlar, ilanlara yaptığınız başvurular, başvuru durumları, verdiğiniz ve aldığınız
              değerlendirme ve puanlamalar.
            </>,
            <>
              <strong className="text-ink">Görsel Veriler:</strong> Profil fotoğrafınız ve ilanlarınıza
              yüklediğiniz konut fotoğrafları.
            </>,
            <>
              <strong className="text-ink">Konum Verileri:</strong> İlan içeriğinde beyan ettiğiniz il,
              ilçe, semt ve yaklaşık konum bilgisi.
            </>,
            <>
              <strong className="text-ink">İşlem Güvenliği Verileri:</strong> Şifreniz (geri döndürülemez
              şekilde şifrelenmiş/hash&rsquo;lenmiş olarak saklanır), oturum ve kimlik doğrulama
              kayıtları, IP adresi, log kayıtları, tarayıcı ve cihaz bilgileri.
            </>,
            <>
              <strong className="text-ink">Mesajlaşma İçerikleri:</strong> Platform üzerinden diğer
              kullanıcılarla gerçekleştirdiğiniz yazışmalar.
            </>,
          ]}
        />
        <p className="mt-4 rounded-xl border border-line bg-surface p-4 text-sm leading-7">
          <strong className="text-ink">Önemli:</strong> Homyy, kural olarak özel nitelikli kişisel
          veri (sağlık, din, üyelik, biyometrik veri vb.) talep etmemektedir. İlan içeriklerinde,
          profil açıklamalarında veya mesajlarda bu tür verileri paylaşmamanızı önemle rica ederiz.
        </p>
      </Section>

      <Section number="3" title="Kişisel Verilerin İşlenme Amaçları">
        <p>Kişisel verileriniz aşağıdaki amaçlarla işlenmektedir:</p>
        <List
          items={[
            'Üyelik kaydınızın oluşturulması, hesabınızın yönetilmesi ve kimlik doğrulamanın sağlanması,',
            'Kiralık konut ve ev arkadaşı ilanlarının yayınlanması, listelenmesi ve arama sonuçlarında gösterilmesi,',
            'İlanlara başvuru yapılması, başvuruların ev sahibine iletilmesi ve başvuru sürecinin takibi,',
            'Kullanıcılar arasında platform içi mesajlaşma altyapısının sunulması,',
            'Değerlendirme ve puanlama sisteminin işletilmesi, platformdaki güven ortamının korunması,',
            'Sahte, yanıltıcı veya hukuka aykırı ilanların tespiti ile dolandırıcılığın önlenmesi,',
            'Bilgi güvenliği süreçlerinin yürütülmesi, sistem ve işlem güvenliğinin sağlanması,',
            'Talep, şikâyet ve destek başvurularınızın karşılanması,',
            'Hizmet kalitesinin ölçülmesi, istatistiksel analiz ve platformun geliştirilmesi,',
            'İlgili mevzuattan doğan yükümlülüklerin yerine getirilmesi ve yetkili kamu kurumlarının taleplerinin karşılanması,',
            'Açık rızanızın bulunması hâlinde, tarafınıza kampanya, duyuru ve pazarlama iletileri gönderilmesi.',
          ]}
        />
      </Section>

      <Section number="4" title="Kişisel Verilerin Toplanma Yöntemi ve Hukuki Sebebi">
        <p>
          Kişisel verileriniz; Homyy web sitesi ve mobil uyumlu arayüzleri üzerinden kayıt formları,
          ilan oluşturma formları, başvuru ve mesajlaşma akışları ile çerezler aracılığıyla
          elektronik ortamda otomatik veya kısmen otomatik yollarla toplanmaktadır.
        </p>
        <p>Verileriniz KVKK m. 5 kapsamında aşağıdaki hukuki sebeplere dayanılarak işlenir:</p>
        <List
          items={[
            'Bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması (üyelik ve hizmet sözleşmesinin ifası),',
            'Veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi için zorunlu olması,',
            'Bir hakkın tesisi, kullanılması veya korunması için veri işlemenin zorunlu olması,',
            'İlgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla, veri sorumlusunun meşru menfaatleri için veri işlenmesinin zorunlu olması (güvenlik, dolandırıcılığın önlenmesi, hizmet iyileştirme),',
            'Kanunlarda açıkça öngörülmesi,',
            'Yukarıdaki şartların bulunmadığı hâllerde açık rızanızın bulunması (örneğin ticari elektronik ileti gönderimi).',
          ]}
        />
      </Section>

      <Section number="5" title="Kişisel Verilerin Kimlere ve Hangi Amaçla Aktarılabileceği">
        <p>
          Kişisel verileriniz, KVKK m. 8 ve 9&rsquo;da öngörülen şartlara uygun olarak ve yalnızca
          gerekli olduğu ölçüde aşağıdaki taraflarla paylaşılabilir:
        </p>
        <List
          items={[
            <>
              <strong className="text-ink">Diğer Platform Kullanıcıları:</strong> İlan yayınlamanız
              hâlinde ilan içeriğiniz ve profil bilgileriniz platformda görünür olur. Bir ilana
              başvurduğunuzda ad-soyad, profil bilgileriniz ve varsa üniversite bilginiz ilan
              sahibine iletilir. İletişim bilgileriniz, aksini siz paylaşmadıkça ilan detay
              sayfasında herkese açık şekilde gösterilmez.
            </>,
            <>
              <strong className="text-ink">Tedarikçi ve Hizmet Sağlayıcılar:</strong> Sunucu ve bulut
              barındırma, veri tabanı, e-posta gönderimi, görsel depolama, güvenlik ve analiz
              hizmeti aldığımız iş ortakları ile hizmetin sunulması amacıyla sınırlı olarak.
            </>,
            <>
              <strong className="text-ink">Yetkili Kamu Kurum ve Kuruluşları:</strong> Mahkemeler,
              savcılıklar ve idari makamların mevzuata uygun taleplerinin karşılanması amacıyla.
            </>,
            <>
              <strong className="text-ink">Hukuki Danışmanlar ve Denetçiler:</strong> Hukuki
              yükümlülüklerin yerine getirilmesi ve hakların korunması amacıyla sır saklama
              yükümlülüğü altında.
            </>,
          ]}
        />
        <p>
          Homyy, kişisel verilerinizi pazarlama amacıyla üçüncü kişilere satmaz veya kiralamaz.
          Yurt dışına aktarım, KVKK m. 9 kapsamındaki şartlara uygun olarak gerçekleştirilir.
          Platformun veri tabanı ve sunucu altyapısı bulut hizmeti sağlayıcıları üzerinden
          sağlandığı için, kişisel verileriniz gerekli teknik ve idari güvenlik önlemleri alınarak
          Almanya&rsquo;da bulunan sunucularda barındırılmaktadır.
        </p>
      </Section>

      <Section number="6" title="Kişisel Verilerin Saklanma Süresi">
        <p>
          Kişisel verileriniz, işlendikleri amaç için gerekli olan süre boyunca ve ilgili mevzuatta
          öngörülen zamanaşımı süreleri dikkate alınarak saklanır. Üyeliğinizi sonlandırmanız
          hâlinde verileriniz, hukuki yükümlülüklerimiz ve olası uyuşmazlıklarda ispat yükümlülüğü
          bakımından gerekli olan süre sonunda silinir, yok edilir veya anonim hâle getirilir.
        </p>
      </Section>

      <Section number="7" title="Veri Güvenliğine İlişkin Tedbirler">
        <p>
          Homyy, kişisel verilerin hukuka aykırı olarak işlenmesini ve verilere hukuka aykırı
          erişilmesini önlemek ile verilerin muhafazasını sağlamak amacıyla uygun güvenlik düzeyini
          temin etmeye yönelik gerekli teknik ve idari tedbirleri almaktadır. Bu kapsamda şifreler
          geri döndürülemez şekilde şifrelenerek saklanmakta, yetkisiz erişimlere karşı yetki
          matrisleri ve kimlik doğrulama mekanizmaları uygulanmaktadır.
        </p>
      </Section>

      <Section number="8" title="İlgili Kişi Olarak Haklarınız">
        <p>KVKK&rsquo;nın 11. maddesi uyarınca veri sahibi olarak aşağıdaki haklara sahipsiniz:</p>
        <List
          items={[
            'Kişisel verilerinizin işlenip işlenmediğini öğrenme,',
            'Kişisel verileriniz işlenmişse buna ilişkin bilgi talep etme,',
            'Kişisel verilerinizin işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,',
            'Yurt içinde veya yurt dışında kişisel verilerinizin aktarıldığı üçüncü kişileri bilme,',
            'Kişisel verilerinizin eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme,',
            'KVKK m. 7&rsquo;de öngörülen şartlar çerçevesinde kişisel verilerinizin silinmesini veya yok edilmesini isteme,',
            'Düzeltme, silme ve yok edilme işlemlerinin kişisel verilerinizin aktarıldığı üçüncü kişilere bildirilmesini isteme,',
            'İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,',
            'Kişisel verilerinizin kanuna aykırı olarak işlenmesi sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme.',
          ]}
        />
      </Section>

      <Section number="9" title="Başvuru Yöntemi">
        <p>
          Yukarıda sayılan haklarınıza ilişkin taleplerinizi, Veri Sorumlusuna Başvuru Usul ve
          Esasları Hakkında Tebliğ&rsquo;e uygun olarak{' '}
          <strong className="text-ink">sahinokdem@gmail.com</strong> adresine iletebilir veya
          platform üzerindeki destek kanallarını kullanabilirsiniz.
          Başvurunuzda ad-soyadınız, iletişim bilgileriniz ve talebinizin konusunun açıkça yer
          alması gerekmektedir.
        </p>
        <p>
          Talebiniz, niteliğine göre en kısa sürede ve her hâlükârda en geç{' '}
          <strong className="text-ink">30 (otuz) gün</strong> içinde ücretsiz olarak
          sonuçlandırılacaktır. İşlemin ayrıca bir maliyet gerektirmesi hâlinde Kişisel Verileri
          Koruma Kurulu tarafından belirlenen tarifedeki ücret talep edilebilir.
        </p>
      </Section>

      <Section number="10" title="Değişiklikler">
        <p>
          Homyy, işbu Aydınlatma Metni&rsquo;ni mevzuat değişiklikleri ve hizmetlerindeki
          güncellemeler doğrultusunda değiştirme hakkını saklı tutar. Güncel metin her zaman bu
          sayfa üzerinden yayımlanır ve yayımlandığı tarihte yürürlüğe girer.
        </p>
      </Section>

      <div className="mt-12 border-t border-line pt-4 text-muted">
        <p className="mt-8 text-sm">Üyelik koşullarını da incelemek ister misiniz? <Link to="/kullanici-sozlesmesi" className="text-brand hover:underline">Kullanıcı Sözleşmesi’ni okuyun →</Link></p>
      </div>
    </main>
  );
}
