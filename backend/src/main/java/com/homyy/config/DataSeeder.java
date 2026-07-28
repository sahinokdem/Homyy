package com.homyy.config;

import com.homyy.model.*;
import com.homyy.repository.ListingRepository;
import com.homyy.repository.ReviewRepository;
import com.homyy.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.util.List;

/** Seeds Turkish demo data on first boot (disable with APP_SEED_ENABLED=false). */
@Configuration
public class DataSeeder {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    @Value("${app.seed.enabled}")
    private boolean seedEnabled;

    @Bean
    CommandLineRunner seed(UserRepository users, ListingRepository listings,
                           ReviewRepository reviews, PasswordEncoder encoder) {
        return args -> {
            if (!seedEnabled || users.count() > 0) {
                return;
            }
            log.info("Seeding Homyy demo data...");
            String pwd = encoder.encode("123456");

            User ayse = users.save(User.builder()
                    .fullName("Ayşe Yılmaz").email("ayse@ogrenci.com").password(pwd)
                    .role(Role.OGRENCI).university("İstanbul Teknik Üniversitesi")
                    .bio("İTÜ Bilgisayar Mühendisliği 3. sınıf öğrencisiyim. Sessiz ve düzenli bir ev arkadaşıyım.")
                    .build());

            User mehmet = users.save(User.builder()
                    .fullName("Mehmet Demir").email("mehmet@ogrenci.com").password(pwd)
                    .role(Role.OGRENCI).university("Boğaziçi Üniversitesi")
                    .bio("Boğaziçi İşletme öğrencisiyim. Kitap okumayı ve kahve yapmayı severim.")
                    .build());

            User kemal = users.save(User.builder()
                    .fullName("Kemal Öztürk").email("kemal@evsahibi.com").password(pwd)
                    .role(Role.EV_SAHIBI).phone("0532 000 00 00")
                    .bio("15 yıldır Kadıköy bölgesinde öğrencilere ev kiralıyorum. Öğrenci dostu ev sahibi.")
                    .build());

            User fatma = users.save(User.builder()
                    .fullName("Fatma Kaya").email("fatma@evsahibi.com").password(pwd)
                    .role(Role.EV_SAHIBI).phone("0533 000 00 00")
                    .bio("Beşiktaş ve Şişli bölgesinde eşyalı daireler kiralıyorum.")
                    .build());

            seedListing(listings, kemal, ListingType.EV_ODA,
                    "Kadıköy'de Metroya 5 Dakika Eşyalı 2+1 Daire",
                    "Kadıköy Moda'da, metro ve metrobüse yürüme mesafesinde, tamamen eşyalı 2+1 daire. "
                    + "Bina 5 yıllık, dairede kombi, beyaz eşya ve internet altyapısı mevcut. "
                    + "Öğrenciye kiralık, depozito 1 kira bedelidir. Faturalar hariçtir.",
                    new BigDecimal("18500"), "İstanbul", "Kadıköy", 2, 85, true,
                    List.of("https://picsum.photos/seed/homyy1a/1200/800",
                            "https://picsum.photos/seed/homyy1b/1200/800",
                            "https://picsum.photos/seed/homyy1c/1200/800"));

            seedListing(listings, fatma, ListingType.EV_ODA,
                    "Beşiktaş'ta Kampüse Yakın Ferah 1+1",
                    "Beşiktaş çarşıya 10 dakika yürüme mesafesinde, güney cepheli, bol ışık alan 1+1 daire. "
                    + "Yeni boyalı, banyo ve mutfak yenilendi. Isınma merkezi sistem, aidat dahildir. "
                    + "Sadece öğrenciye veya çalışan tek kişiye verilecektir.",
                    new BigDecimal("22000"), "İstanbul", "Beşiktaş", 1, 55, true,
                    List.of("https://picsum.photos/seed/homyy2a/1200/800",
                            "https://picsum.photos/seed/homyy2b/1200/800"));

            seedListing(listings, ayse, ListingType.EV_ARKADASI,
                    "Moda'da 3+1 Dairede Kız Ev Arkadaşı Arıyorum",
                    "Moda sahiline 5 dakika mesafede 3+1 dairede boşalan oda için kız ev arkadaşı arıyoruz. "
                    + "Evde şu an iki İTÜ öğrencisi yaşıyor. Oda eşyalı (yatak, çalışma masası, dolap). "
                    + "Kira kişi başı 9.000 TL + faturalar ortak bölüşülüyor. Sigara içilmeyen bir evdir.",
                    new BigDecimal("9000"), "İstanbul", "Kadıköy", 3, null, true,
                    List.of("https://picsum.photos/seed/homyy3a/1200/800",
                            "https://picsum.photos/seed/homyy3b/1200/800",
                            "https://picsum.photos/seed/homyy3c/1200/800"));

            seedListing(listings, mehmet, ListingType.EV_ARKADASI,
                    "Etiler'de Öğrenci Evine Ev Arkadaşı Aranıyor",
                    "Boğaziçi Güney Kampüs'e 15 dakika mesafede 2+1 dairede oda boşaldı. "
                    + "Ev arkadaşım ve ben yüksek lisans öğrencisiyiz, sakin ve ders odaklı bir evimiz var. "
                    + "Oda eşyasızdır, dilerseniz mevcut eşyaları uygun fiyata devralabilirsiniz.",
                    new BigDecimal("11000"), "İstanbul", "Beşiktaş", 2, null, false,
                    List.of("https://picsum.photos/seed/homyy4a/1200/800",
                            "https://picsum.photos/seed/homyy4b/1200/800"));

            seedListing(listings, ayse, ListingType.ESYA,
                    "IKEA Çalışma Masası ve Sandalye (Az Kullanılmış)",
                    "Mezun olup taşındığım için satıyorum. IKEA MICKE çalışma masası (beyaz, 105x50 cm) "
                    + "ve MARKUS ofis sandalyesi birlikte satılıktır. 1 yıllık, az kullanılmış, "
                    + "çiziksiz durumdadır. Kadıköy'den elden teslim edilir.",
                    new BigDecimal("3500"), "İstanbul", "Kadıköy", null, null, null,
                    List.of("https://picsum.photos/seed/homyy5a/1200/800",
                            "https://picsum.photos/seed/homyy5b/1200/800"));

            seedListing(listings, mehmet, ListingType.ESYA,
                    "Mini Buzdolabı - Öğrenci Evi İçin İdeal",
                    "Yurda geçtiğim için satıyorum. 90 litrelik A+ mini buzdolabı, 2 yıllık, "
                    + "sorunsuz çalışıyor. Tek kapılı, küçük buzluğu var. Beşiktaş'tan elden teslim. "
                    + "Fiyatta küçük pazarlık payı vardır.",
                    new BigDecimal("2750"), "İstanbul", "Beşiktaş", null, null, null,
                    List.of("https://picsum.photos/seed/homyy6a/1200/800"));

            reviews.save(Review.builder().landlord(kemal).reviewer(ayse).rating(5)
                    .comment("Kemal Bey çok ilgili bir ev sahibi. Arızaları aynı gün çözdü, depozitoyu eksiksiz iade etti.")
                    .build());
            reviews.save(Review.builder().landlord(kemal).reviewer(mehmet).rating(4)
                    .comment("Ev ilandaki gibiydi, iletişimi hızlıydı. Gönül rahatlığıyla tavsiye ederim.")
                    .build());

            log.info("Homyy demo data seeded.");
        };
    }

    private void seedListing(ListingRepository repo, User owner, ListingType type,
                             String title, String description, BigDecimal price,
                             String city, String district, Integer roomCount,
                             Integer size, Boolean furnished, List<String> photoUrls) {
        Listing listing = Listing.builder()
                .owner(owner).type(type).title(title).description(description)
                .price(price).city(city).district(district)
                .roomCount(roomCount).sizeSquareMeters(size).furnished(furnished)
                .build();
        int order = 0;
        for (String url : photoUrls) {
            listing.getPhotos().add(ListingPhoto.builder()
                    .url(url).sortOrder(order++).listing(listing).build());
        }
        repo.save(listing);
    }
}
