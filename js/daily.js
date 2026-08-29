/* ═══════════════════════════════════════
   🎀 Section 3: B's Daily Activities
   Vertical Scrapbook Journal Stream with Expand/Collapse
   ═══════════════════════════════════════ */

const DailySection = {
  expandedIndex: null,

  defaultEntries: {
    '2026-06-12': {
      story: `allo sayangg, day 1 ditinggal kamu nih hehe. rasanya masih berat banget sayangg, akunya ngerasa kosong banget jalanin hari aku tanpa kamu. akunya kangen banget sayangg. hari ini pas aku bangun tadi seneng banget, walaupun tetep masih kalah sama rasa sedih nya sih. senengnya karna aku dapet bunga dari kamu sayang (responnya udah di sendthesong ya sayang). sempet chattan sama kamu sebentar sebelum kamu turun dari kereta. hati aku rasanya makin lemes sayang, sedih banget. aku kaya gabisa bayangin hari aku bakal sesepi apa tanpa kamu. hari aku yang rasanya bakal berat lagi buat dijalanin. sayang tapi kamu bakal dari alasan aku buat kuat dan semangat jalanin hari nya aku, aku janji. walaupun bakal di iringi dengan rasa rindu yang rasanya udah ga ketampung ini. terus siang nyaa aku prp soljum sayang. aku soljum dengan keadaan lemes letoy tidak berdaya sebenernya. ih sayang panas bangeettt, sunburn dah aku. SAYANG HEHEHEH. kali iniii aku dapet nasi box sayaanggg. aku ga ngalah lagi, ga aku kasi bocil lagi HAHAHAH. karena tadi emang banyak, jadinya aku dapet dehh. tadi lauknya telor bulet, mie goreng, sama tempe dan sambel. mantepp sekali bukaannn, yaa walaupun masi kalah sama mbg kamu sii HAHAHAHA. aku selesai soljum langsung pulang. pas sampe rumah aku bikin es sayang, isi tumbler. SEGER BANGEETTTT. tadinya mau mam dulu, tapi akunya belom pengen mam. jadinya aku bobo dulu dehh. sorenya aku bangun bobo, terus akunya mam nasi nyaa. mam aja rasanya kaya nelen batu dah ini, kangen banget aku sayangg. seharian aku play spotify sayang, yep yep ofc lagu galau hehehe. teruss aku coba ngechat si ferdi, temen aku yang aku bilang ngerti web itu sayangg. eh ternyata dia malem ini free, jadinya aku ajak dia ketemu buat minta diajarin bikin web sayangg. abis solat magrib aku prp buat ketemu ferdi, di cafe janjiannya. aku bawa laptop akuu, aku otw nya ga pake earphone ko sayangg pinter kaann??? terus pas sampe sana dianya belom datengg, jadinya aku nungguin duluu. aku pesen minum duluann, aku pesen menu namanya regal milk flavor??? kayanya itu deh. aku kan bilang ya aku lagi suka yang milk milk gitu, tapi itu dia rasanya ga terlalu milk?? tapi enak si gegara ada rasa regal regalnya, yaaa 7/10 lah yaa( AKU LUPA MINTA LESS SUGAR) buset manis bangett, jadi aku tungguin cair dulu bentar HAHAHA. teruss ga kama ferdinya datengg. dia mesen minum leci yakult kayanya? terus aku disuru nyobain katanya enak, aku cobain dikit EH BENERAN ENAK KOCAK. aku merasa gagal milih pilihan aku itu. teruss udahh dehh aku diajarin dia sayang cara bikin web nyaa. ih baiknyoo. sampe pake alat buat web nya dia gitu dehh, itu harusnya bayar sayangg. tapi aku dipinjemin sama diaa. aku cuma bayar buat bikin nama web nya doang sayang. terus yaudah dehh ngobrol ngobrol bentarr, teruss karna aku gaenak jadinya aku bayar bill nya. TADINYA DIA YANG MAO BAYAR, uda gilee kali. uda aku yang minta tolong, nyusahin sekaliii. terus sayang pas sampe rumahh aku nya masi pengen tau banget tentang bikin web inii. jadi pas sampe ruma aku langsung buka laptop buat belajar lagii heheeheh. seruuu ternyata sayaanggg. aku sampe mau bobo masi mainin web web kentut ituu sayangg. omggg cantt waittt buat ngasi tau web nya ke kamu sayangg. aku uda tauuu konsepnya bakal kaya gimana sayangg. teruss pas aku pikir uda cape sama web tugas itu, akhirnya aku bikin web yang buat kamu sayangg. ternyata walaupun uda cape mikir sama web tugas itu, kalo bikin nya buat kamu mah ilang gitu aja sayang capenya. aku seneng aja gitu bikinnya sayang, sambil dengerin lagu lagu yang ngingetin aku tentang kamu. sayang kangeeennn. aku agak bingunh mau diisi apa aja web kamu nya sayangg. tapi semoga kamu suka yaa. aku kangen banget sama kamu sayang. kerjaan aku hari ini bolak balik tiktok, ig, sendthesong, spotify, dll dehh. teruusss pas buka sendthesong kamunya uda ngirimin akuuu!! happyyy!!!! makasih ya sayang udah kirimin aku sendthesong, aku berasa kaya masi keep in touch sama kamu sayang. aku kangen banget sayang. ini aku ngetik ini pas mau ready bobo sayangg. sayangg hari ini ngapain aja yaa, mam nya berapa kali sayangg?? sobet nya enak gaaa?? happy ga sayangg?? miss u so bad sayangg. sleepwell sayang, goodnightt, have a good rest sayangku. camat boboo sayangg, aku bobo yaa sayangg. ayaffyuu sayangg. will n always, my forever moow sayang 🤎🤎🤎`
    },
    '2026-06-14': {
      story: `allo sayangg back with b's daily activities!! sayang aku kangen banget. aku sedih banget sayang. kayanya hari ini ga bakal banyak yang aku ceritain sayang, maafin aku ya sayang. ternyata hari ini akunya drop sayangg. pas dari semalem pusingnya ternyata pas pagi tadi bangun pusing nya masih ada dan makin pusing, badan akunya panas sayang, lemes. huhuhu maafin aku sayang akunya sakit, tapi aku ga kenapa napa sayangg. sayang aku sedih, akunya mau bilang sakit ke mamah tapi aku gamau bilang. soalnya mamah nya lagi berantem sama ayah, kemaren juga dia ngeluh gaenak badan. jadinya aku nya urus diri aku sendiri sayang, huhu sedih. tapi aku ga kenapa napa sayang. coba kalo gi sama kamu ya sayang, akunya pasti udah ngedoh ngedoh ke kamu sayang. aku kangen banget sama kamu sayang. aku sedih sayang. terus tadi siang aku kebawah ambil mam, terus aku ambil obat aku minum panadol sayang. terus aku coba buat lanjutin web aku, karna harus di cicil cicil, tugas aku udah numpuk mau uas. aku pusiny banget sebenernya, cuma lumayan sayang jadi progres web nya. ga lama agak sorean aku nya ketiduran terus akunya baru bangun pas malem. pas aku bangun teenyata kamu nya chat aku sayang. kamunya nanya aku cape kenapa, huhu makin sedih. kayanya kamu liat dari repostan aku yaa? ih harusnya aku gausah terlalu ekspos ya sayangg. aku nya bisa ko keep sendiri sayang. tapi sayang :( ga boong aku butuh kamu di keadaan aku kaya gini. rasanya aku mau marah, tapi aku sadar keadaan kaya gini pun aku yang buat. aku nya sedih, aku bener bener ngerasa sendiri banget sayang. aku sedih karna dibayangan aku harusnya aku gi manja, ngeluh, diperhatiin sama kamu dikeadaan kaya gini. tapi kali ini aku kaya balik lagi ke diri aku yang dulu pas lagi ga sama kamu, akunya sendiri lagi. aku harus, mau ga mau lewatin semuanya sendiri sayang. aku sedih sayang. aku minta maaf sayang akunya ga sekuat itu sayang. tadi kamu begging ke aku buat cerita ke aku, tapi maafin aku ya sayang akunya gamau kasi tau kamu. sayang, alasan aku itu karna keadaan kita sekarang lagi kaya gini aja ko. kamu tau dan paham kan, kalo aku ngerasa ada penghalang nya aku jadi gabisa all out abt my feeling sayang. sejujurnya aku pengen banget cerita sama kamu sayang, aku pengen ngeluh sama kamu, aku mau disayanh sayang kamu. tapi gatau kenapa aku ngerasanya kalo akunya kaya gitu, akunya tandanya lemah sayang. sedangkan kamu disana baik baik aja sayang, aku seneng ko sayang. makanya aku gamau keliatan lemah didepan kamu sayang. aku nya juga harus bisa kaya kamu, tetep live well walaupun mungkin di hati kita selalu pengen berontak sama keadaannya. sayang nanti aku coba buat lebih kuat lagi ya sayang. tapi aku sebenernya sebel kalo kamunya nyuru aku jangan sedih. how can sayang? how can i handle this sad feeling? aku disini harus adaptasi lagi jalanin hari aku tanpa kamu, aku sendiri lagi, aku kosong lagi. how sayang?? u told me to be happy here, sayang aku ngerasa bisa baik baik aja udah syukur. aku yakin ini cuma masalah waktu, (harusnya). semoga hari hari berikutnya aku bisa lebih kuat ya sayang. aku harusnya bisa lebih kuat daripada kamu sayang. aku coba lagi ya sayang. maaf akunya bikin kamu ngerasa useless, aku tau gimana rasanya diposisi itu tapi akunya bikin kamu ngerasain itu, masfin aku sayang. tapi aku beneran gabisa ungkapin semuanya ke kamu dengan adanya penghalang keadaan kita sekarang sayang. maafin aku ya sayang. sayang selalu aku butuhin, aku selalu butuh kamu kapanpun sayang. makasih ya sayang udah coba buat nenangin aku, perhatiin aku, kamu peduli sama aku. makasih ya sayang. at least malem ini aku ga terlalu ngerasa sendirian. akunya minta masf sayang, akunya ngerepotin kamu dengan akunya kaya gini, padahal baru berapa hari. aku minta maaf ya sayang kalo akunya ganggu kamu sayang. sayang tapi akunya kesepian :(( aku butuh kamu sayang :(( aku kaya ga kuat banget jalanin keseharian aku rasanya :(( akunya sendirian sayang :(( aku gamau sendirian :( \n\nbesok aku kelas pagi sayang, semoga besok membaik yaa aku nyaa. karna aku gamau absen heheww. ini aku mau minum obat abis itu aku bobo ya sayang. sayang once again timakasi malem ini udah chattan sama aku. kamu bikin aku ngerasa sedikit lebih baik sayang, thats why i said i always need u sayang. timakasi yaa sayang, masfin aku ngerepotin kamu sayang. aku sayang banget sama kamu sayang. ayaffyuu sayang, will n always my forever moow sayang.. 🤎🤎🤎`
    },
    '2026-06-15': {
      story: `alloo sayangg back with b's daily activities!! sekarang 06.46 aku baru sampe di indomaret sayang. kepala aku masih pusing huhuu. tapi aku uda bawa obatnya ko, nanti set 11 kan pulang, mau beli mam dulu baru minum obat. soalnya nanti mau kerkom ngerjain tugas tugas, yaallah aku kuat ga ya sayang. kamu pasti sekarang belom bangun yaa sayang. aku tadi pagi pas baru bangun ngecekin sosmed kamu sayang, huhu so sad gaada update dari kamu. sedih dehh, aku kalo gi ngecek gitu kamu nya gaada update. aku kaya buta banget sama kabarnya kamu sayangg. update moree plss sayangg, kadang update sosmed kamu tu bikin semangat tau. sekedar repostan tiktok kamu, atau kamu gi dengerin apa di spotify, sendthesong apa lagiiii. ih kamu uda ga kirimin aku sendthesong lagi deh, kamu uda ga kangen aku ya? huhu. micuu so bad sayang. \n\n(sayang ini aku lanjutin pas bangun bobo besoknya) hehehehe karna semalem ternyata ditemenin kamu bobonyaaa heheheheh. happyy sayaangg, happyy bangettt. tapi akunya juga sedih, sedihnya karna kamu harus lewatin hari yang berat kemarin karna harus jenguk orang jahat huhu. pasti sayang sedih yaa, tapi sayang sekuat ituu, kamu sekuat itu sayang. maafin orang orang yang dengan ga sengaja ngorek luka kamu lagi ya sayangg. semoga sayang selalu diberi kekuatan buat ngehandle luka itu, sampai nanti sayang udah bener bener bisa berdamai dengan luka itu yaa. aku yakin suatu saat nanti rasa sakit kamu, luka kamu sekarang bakal diganti dengan banyak hal baik yang datang ke kamu, buat mengcover luka luka itu sayang. sayang makasih ya udah cerita ke aku, udah luapin ke aku sedihnya. semoga aku selalu bisa jadi safe placenya kamu ya sayang. no matter what happens, aku bakal terima kamu apa adanya sayang. gaperlu malu dengan luka kamu ya sayang, aku bakal peluk semua luka luka kamu. aku cintai kamu sampai luka luka kamu sayang. aku bakal ada buat kamu terus sayang. kamu inget itu terus ya. aku seneng bisa callan sama kamu lagi sayang, walaupun cuma denger kamu cekikikan kecil terus ngomel ngomel ke si mociii. at least aku bisa denger suara kamu lagi sayang. aaaa tenang banget rasanya denger suara kamu sayangg, pengen denger teruusss. makasih ya sayang udah mau ngusahain buat bisa callan sama aku pas lagi ada kesempatannya. aku sayang banget sama kamuu. ayaffyuu ayaffyuuu sayangkuu cintaku cantikkuu, will n always my forever moow sayang 🤎🤎🤎`
    },
    '2026-06-16': {
      story: `alloo sayaangg welcome backk to b's daily activities sayangg!!! akuu pas bangun bangun baca ada notif dari kamu sayangg. semalem ketiduran pas lagi callan sama kamu, aaa maaf ya sayangg. aku sebenernya sangat menyesali karna ketidurann, harusnya aku bisa callan sama kamu lebih lama. tapi tidak bisa berbohong kalo mata aku rasanya senyaman itu kalo gi callan sama kamu sayang, serasa kaya lagi di empok empok mata akunya😭😭😭 jadi ngantukaann, yakan itu karna nyaman yakaannn. terus di chatnya kamu, kamu bilang suru bales pas paginya. aku seneng kamu bilang gitu, karna kalo kamu ga bilang gitu aku kayanya ga bales. karna kembali lagi dengan batasan kita pada saat ini sayang. akhirnya aku bales chat kamu dehh, ucapin have a nice day ke kamu di akhirnyaa. teruss aku pas agak siangann aku dipanggil mamah sayang, mamah nanyain siapa kira kira yang bisa buat ngecat kontrakannya nenee. dia lagi nyari nyari orang, karna katanya tukang lagi pada gabisa. terus akhirnya aku mengajukan diri tapi aku tanya dulu ada cuannya apa kagakk hehehehehe. terus katanya adaaa. yaudaaa akhirnya aku gasken baeee. mayaann yakaann. akhirnya aku ngecat kontrakan nene sayangg. dari siang sampe soreann sayangg. teruussss pas aku udah selesaii dah tu, aku pulang lahh. nahh aku uda langsung ke atas, niatnya mau langsung mandi, udah cape jadi biar enak istirahatnyaaa. tapi ternyata sabunnya abis, yaudah aku niat mau kebawah ambil sabun. TAPI AKU MALAH JATOH DARI TANGGA 😭😭😭😭😭😭 sumpah yaallah. pandangan aku lagi ngawur kayanya itu sayangg, jadi akunya tu kayaa ngeliatnya tangganya udah aku injek tapi ternyata belom anjir. akhirnya yaudah aku jatoh, setengah duduk setengah miring nahan pake tangan, jadi kaya nyamping gitu aku kamu ngerti gaaaa. kepala aku juga kena gagang pegangan tangga sayang huhuhu, lupa ingatan dah ini. awalnya ga berasa syaangg, itu aku masi bisa langsung bangun, keatas lagi, langsng mandi. eh pas abis mandi ko kaya berasa ni ya kaki aku, sakitnya ga ilang ilang. terus yaudaa akhirnya selesai mandi aku bawa bobo aja lah nii, mau istirahat duluu, niatnya mau ngerjain web nanti maleman. tapi ternyata pas aku bangun bobo, ko sakit kakinya ga ilang ilang sayang huaaa. ngilu gituuu. eh teruss aku di call mamah disuruh kebawah. dan pas aku bangun, wah gila berasa banget pas dibawa jalan. tapi aku act like im okay karna mau ke mamah. ternyata mamah ngasih duit yang ngecat tadi yuhuuuu. senengg happyyy.AKU NIATNYA MAU LANGSUNG CHAT KAMUUU, aku mau beli kalung kamuuuu aku mau nanya ke kamuu sayangg. terus akhirnya aku ke atass, aku buka hp. ehh ternyata kamunya chat aku sayangg. kamu nya nyariin akuu, akunya worryy. huhuhuu ikatan batin emang gaperna salah ya sayangg. maaf ya sayang hari ini akunya gaada update sosmed kamunya jadi worry sama aku sayang. aku yang tadinya mau langsuny nanyain ke kamu, tapi jadi harus cerita ke kamu mau gamau karna biar kamu tau aku kenapa ga buka sosmed seharian sayang. huhuhu maaf sayang akunya bikin kamu marah ternyata, akunya bikin kamu khawatir sayang, aku nya gabisa jaga diri akuu. kamunya nyuru aku buat urut dan bilang mamah, tapi akunya gamuu. aku gamau bukan tanpa alasan sayangg. kalo yang diurut, aku masih mikirnya bakal membaik kali ni nantii. jadi niatnya mau liat ada progres dulu atau engga, ya sama takut juga si sebenernya sayang. terus kenapa ga bilang mamah, sayang, aku ga bilang karna keadaan dirumah lagi gaenak sayang. mamah nya lagi sensitif banget, aku takut buat bilang. karna kalo aku bilang pun belum tentu aku diperhatiin sayang. jadi aku takut buat sakit hati, makanya mending aku keep sendiri aja sayang. i can handle myself ko sayangg, kan ada kamuu. terus karna kamu nya marahh, akunya jadi gajadi nanya kamu sayangg huhu, next dayy kali yaa sayangg. sayang once again maafin aku yaa, akunya bikin kamu marah, worry. semoga besok kamunya amarahnya udah mereda ya sayang, makasih ya sayang udah care sama aku. sumpah kamu sepeduli itu sama aku, aku sedih huhu. sedihnya yang seneng bersyukur gitu sayang. aku bersyukur banget punya kamu yang peduli sama aku, makasih banyak yaa sayang. walaupun aku susah dibilanginnya, semoga kamu ga kapok dan tetep mau peduli sama aku ya sayangg. aku izin bobo yaa sayangg, ini udah aku olesin minyak kakinya. besok aku kelas sayangg. sleepwell sayangg, goodnightt have a nice dream yaa sayangg. ayaafyuuu sayanggku cintakuu, will n always, my forever moow sayang... 🤎🤎🤎 doainn kakj akunya membaik yaa sayangg🤎🤎`
    },
    '2026-06-17': {
      story: `allooo sayangg welcome backk to bian's daily activitieess sayaangg!!! 8.48 aku lagi di indomaret sayangg, dikit lagii otw kampus sayangg. huhuhuu kakinya sakitt, ini aku duduk pantat aku sakit sebelah sayang. huhuhuu lebih sedih lagi karna kamu nya marah sama aku semalemm huhuhuhuuu. maafin aku sayangg. aku beneran setakut itu buat diurut sayangg. SAYANG AKU LANJUT NANTI INI UDA MAU KE KAMPUS\n\nit's 00.23 am sayang, aku mau lanjutin cerita aku hari ini. tadi pas sampe kelas si isan notice aku jalannya agak beda😭 terus aku ceritain dehh, terus dianya bawell bangettt. matkul pertama kan ecommarce ya sayang, aku presentasi deh tu maju bawa laptop. aku kasih liat web nyaa, terus dosennya uda bilang bagus si. terus cuman diingetin masalah keaktifan web nya sayang. jadi katanya nanti diliat ada yang chat atau engga dari web nya situu. aaaa pusingg. katanya makin banyak yang chat nanyain produk jadi makin bagus nilainya sayangg. aku gatau ni nanti siapa bae aku suru buat chat dari web aku sayangg. terus uda dosennya cepet keluarnya karna cuma ngecek ngecekin progres web doang. aku kan biasanya beli gorengan ya sayangg, aku pengen ke kantinn tapi gaboleeee ama isan anjirr. akhirnya dia mau beliin, aku nitip ama diaaa 😭😭 yaallah uda kaya mao mati aja kali aku diperlakuan seperti itu, tapi bae bat ya dia. terus aku nitip batagor kaya biasa. dia balik ke kelass dehh, aku mam batagornyaa. terus ga lama dosen kedua masuk. langsung presentasi, 1 kelompok doang alhamdulillah. si saripah hari ini ga ngoceehhh, dia keluar cepet jugaaa. alhamdulilllaahhhh. terus yauda akhirnya selesai kelas dehh. pas mau jalan si isan nyebelin ngeledek aku jalannya pincang pincanggg, kentuuttt. terus uda jalan pelan pelan ke parkirann, terus isannya bawa motor akuu, aku dibonceng diaa. kita ke kos dia sayangg. karna uda plan rabu mau ngerjain artikell. niatnya ma mau diluar tapi dianya kesian aku lagi kaya gini jadinya di kos ajaa. pas sampe kos dia nanya mao makan dulu apa emgga, akhirnya beli mam dulu sayangg. dia yang beliinwkwkw, aku beli ayam bakar sayangg. terus uda di balik, mam, abis itu ngerjain artikel. selesai ngerjain artikel akunya ngantuk bangett, akhirnya kwtiduran aku nya. bangun bangun soree. aku langsung prp pulangg. terus si isannya mao mganterin akuuuuuuu, katanya dia takut akunya kenapa napa. yaallaahh. akhirnya aku boncengan pke motor aku, terus si isan mintol temen kosnya buat bawa motor dia ngikutin kitaa. jadi dia baliknya sama temen kosnya dia ini. IH MYUSAHIN BANGETTTT, aku uda gamau padahal tapi dianya maksa anjirr. terus abis itu uda sampe rumaa, aku langsung rebahan bentarr, ga lama aku mandi terus magriban. ehh pas liat hp ternyata kamu chat akuuuu hehehe. happyy liat notif kamu sayangg.`
    },
    '2026-06-18': {
      story: `allo sayangg, welcome back to b's daily activities sayangg!! 10.15 aku belom lama bangun sayang. terus pas tadi subuh aku kebangun akunya liat chat kamu, aku nya langsung senyum tapi akunya gakuat masih ngantuk banget sayang. jadinya akunya ketiduran lagi belom sempet bales chat kamu. seingetku kamu bilang kamu selalu sayang sama aku. terus pas bangun kamunya hapus chat kamu sayang. huhu maafin aku ya sayang kalo akunya baru bales, kamu pasti ngiranya aku gamau bales chat kamu. engga ko sayangg, karna emang akunya baru bangun lagi sayang. jadinya aku lanhsung bales chat kamu. dan aku say sorry ke kamu karna semalem akunya tiba tiba berubah karna ke distract hal itu. maafin aku ya sayang. pagi ini rasanya kinda blue, tapi aku yakin kita akan saling membaik. kita gabole kelamaan diperasaan yang kaya gini ya sayang, apalagi kitanya lagi gabisa bareng. aku gamau ganggu hari kamu sayang, dengan perasaan yang gaenak karna aku. maafin aku yaa sayangg. update kaki aku, pagi ini masih ngilu sayang, birunya juga masih biruu. aku udah chat tukang urut nya, dia baru bisanya sorean sayang katanya. aku juga udah izin sama widi, katanya gapapa. jadi nanti sore aku urut ya sayangg. rasa khawatirnya kamu jadinya bisa berkurang sayangg, okayy?? maafin aku yaa akunya selalu bikin kamu khawatir, akunya ngerepotin kamu, maafin aku sayang. have a nice day yaa sayangg, semoga hari ini perasaan kamu baik baik ajaa, mam nya banyakk, main sama anak anakk nya, nonton film film seruu. remember that i always love u ya sayangg 🤎🤎🤎 aku lanjut nanti lagi sayangg ceritanyaaa\n\n14.01 aku baru selesai mandi sayangg. tadi sempet ketiduran, terus langsung mandi. aku dari bangun ga semangat banget ngapa ngapain sayang, akunya kangen. aku kaya masih ngerasa berat hati gitu loh sayang, akunya ga tenang karna semalem kita ga pamitan yang bener. akunya bikin kamu sedih juga, jadinya sampe sekarang kaya masih ada yang ganjel di hati aku. huhuhu aku ga semangat ngerjain tugasnya. aku ngechattin kamu dari jam 11 tapi sampe sekarang kamunya ga bales. kamunya marah sama aku ua sayang, kamunya masih sedih karna aku ya sayang? maafin aku yaa sayang. sedih. semoga suasana hati kamu baik baik aja disana, i love u`
    },
    '2026-06-20': {
      story: `00.43 (21juni) hehehehe sayaangg ALLOO SAYANGGG welcome back to b's daily activities sayaangg!!! aku ketik inii pas kita lagi sama sama ngerjain hadiah kita sayangg. lucu banget abis spill spill an gift kita masing masingg HAHAHAH. LUCUUNYAAA. jadiii hari inii aku sama kamuuu YEYEYEYEYEYYYY. dari pas semalem ketiduran, pas bangunnya aku merana gitu loh sayangg. kangennya rasanya uda ga ketampung banget sayang. kan semalem chattan bentar tu ya sama kamu, terus akunya ketiduran kocak sebell. terus kemarennya kan seharian ga chat sama kamu, JADINYA AKU GAKUAT KANGENNYA. jadinya aku minta temenin sama kamu hari inii dehh. terus juga sebenernya aku takut kamu pms hari inii, jadi biar akunya nemenin kamu day 1 gitu loh sayangg. tapi ternyata belom dateng bulannya sayangg. karna cian kalo kamu mood nya lagi ga stabil kamunya sendiri, gada tempat buat marah marah gituu. hehehehe karna aku akan selalu siap menjadi tempat kamu meluapkan semua macam mood kamu sayangg. hari ini full sama kamu banget sayang. senenggg. hari ini aku banyak banget ketawa nya sayang, dan pastinya gara gara kamu. kamu bakal selalu jadi alasan aku bisa selepas itu bisa ketawa sayang. lucu ya kita kalo gi bareng, ketawa mulu. walaupun tadi sebenernya aku hampir lose control lagi sama pikiran aku sayang, tapi aku seneng banget kamu langsung se siaga itu buat afirmasi aku, buat ingetin aku, buat yakinin aku kalo pikiran pikiran aku itu ga bener. YA ABIS NYA YA AKU CEMBURU LAH KOCAK!! pas tau ternyata ada kemungkinan si adenya cowonya kaka kamu itu bakal itu. kenttuuuttt kata aku mah kentuutttt. YA AKU TAU KAMU BAKAL TETEP PILIH AKU, CUMA KAN TETEP CEMBURUUU??? mangnya aku gabole cemburu??? huhuhuhuuu akunya sok cool banget lagi didepan kamu, segalaan nyuru pdktan. cuih aslinya aku cemburu banget, aku panas bangetttt. tapi untungnya kamu coba buat tenangin aku, buat ademin akuu pas sore tadi. seneng deh. makanya aku paksain diri aku buat ga larut sama perasaan cemburu aku yang jadinya cuekin kamu, karna kamunya seberusaha itu buat hibur aku, buat yakinin aku. makasih yaa sayangg, sumpa kamu beneran ngehandle perasaan yang ada di diri aku banget sayang. aku bisa setenang itu kalo sama kamu sayang. marah nya aku, cemburunya aku, overthinknya aku, rasanya kaya dipeluk semua sama kamu. aku bersyukur banget sayang bisa punya kamu. timakasi yaa sayangg, buat selalu mau sabar ngadepin aku. sayaangg teruuss kita spoil spoil an gift kitaaa!!!!! LUCU BANGETTT!! sayang aku beneran speechless loh liat gift kamu. AKU GASABARRRR!!!!! setelah sekian lama akhirnta aku bisa dapet gift dari kamuuu sayangg!!! bikinan kamuu?!!! SENENG BANGEETTTTTT BANGEETT!!! mana bagus banget lagi desain sendiri anjirr, CURAANGGG!!!! aku gabisa gambarrr aaaaa. gapapa sayangg, kita punya cara kita masing masing buat do the best buat kado kita ini yakan? AKU JADI TAKUT GA SEEFFORT KAMUUU AAAAA. yu bisaa yuuu. SAYANG AKU GASABAR BANGEETT!!!! yeyeyeyryryeyyyyryreyryeeyyeyeyeyeyeeyyyyy. okeee aku uda dulu nii, mau lanjut chat sama kamu heheheeh. ayaaffyuuu sayanggkuu cantikkuu cintaakuuu. timakasi hari ini uda temenin akuu, aku sayang banget sama kamuuuu. sleepwell sayangg, goodnightt goodnightt sayaanggg. ayaaffyuuu sayaangg, will, n always my forever moow sayanggg!!!! 🤎🤎🤎🤎🤎🤎🤎🤎🤎🤎🤎🤎🤎🤎🤎🤎🤎🤎🤎🤎🤎🤎`
    },
    '2026-06-29': {
      story: `00.42 30 Juni, alloo sayangg welcome back to b's daily activities sayaangg!! hari ini pas tadi pagii aku bangun hp aku gabisa di apa apain karna kepenuhann, jadi nya aku gabisa ngabarin kamu kalo otw, maaf ya sayangg. terus pas sampe indomaret langsung aku otak atikk akhirnya bisaa, jadinya baru ngabarin kamu pas di indomaret. seneng banget sayangg, pas tadi pagi perasaan kita satu sama lain udah better. aku seneng paginya dikirimin video sama kamu, ditemenin kamu, jadi naikin mood aku. apalagi setelah kemaren berantem sama kamu sayang huhuu. teruss udaa deh aku ke kampus, ulangan 2 matkull. selesai matkul ke kos buat mamm, mau bobo ternyata gabisa, akhirnya pulangg. pas pulang akunya malah pusing karna kepanasan jadinya mampir beli jus sambil nunggu ademm. pas disana ditemenin kamu sambil chatan, kitanya kangenan, kamu banyak ceritaa. terus uda deh aku pulang. pas sampe rumaa eehh kamunya ngecalll. hehehe senengggg. jadinyaa aku cerita cerita deh sama kamu di call, walaupun akunya ternyata malah nangis. huhuhu maaf sayang akunya cengeng, dari kemaren pengen banget nangis tapi akhirnya pecah juga pas sama kamu. abis ituu akunya kelonin kamu bobo deh sayangg. pas kamunya boboo akunya beli bensin sama beli minumann. pas sampe ruma akunya langsung mandii. ga lama selesai mandi kamu nya bangunnn. ehh nilai kamu udah keluar semua. A SEMUA SAYAANGG KEREEENNN KEREENNNN. uda aku bilang juga apaaa pasti baguss sayangg. proud of u sayangggg!!!! terus tadi akunya sempet ketiduran sayangg. pas kebangun kitanya reply replyan tiktok sayangg. abis ituuu huhuhuhuu akunya mellow gara gara abis ngomongin mantan mantan crush kamu. kenapa yaa kenapaa yaaa, huhuhuuu mellow nya sampe sekarang. salah aku si, sekarang jadi berat gini perasaannya jadi gabisa bobo. kamu nya sayang nya sama aku kan? sedihh. makasi ya sayang tadi kamunya coba buat nenangin akuu, it mean a lot sayangg. walaupun hati aku masih belum sepenuhnua plongg. pengen nangis sayangg :((( tapi besok pasti mendingan koo, semogaaa yaaa. hoaahh 4 matkul soalnyaa sayangg, haruss goodmood harus`
    }
  },

  userEntries: {},

  init() {
    try {
      if (typeof StorageManager !== 'undefined' && StorageManager.getDiaryMemories) {
        this.userEntries = StorageManager.getDiaryMemories() || {};
        if (this.userEntries['2026-07-28']) {
          delete this.userEntries['2026-07-28'];
          StorageManager.deleteDiaryMemory('2026-07-28');
        }
      }
    } catch (e) {
      console.warn('StorageManager load error:', e);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.renderStream());
    } else {
      this.renderStream();
    }
  },

  getCombinedEntries() {
    const combined = { ...this.defaultEntries, ...this.userEntries };
    delete combined['2026-07-28'];
    return combined;
  },

  formatDateLabel(dateStr) {
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      const day = parseInt(parts[2], 10);
      const monthIdx = parseInt(parts[1], 10) - 1;
      const year = parts[0];
      if (months[monthIdx]) {
        return `${day} ${months[monthIdx]} ${year}`;
      }
    }
    return dateStr;
  },

  toggleEntry(cardEl, idx) {
    const isCurrentlyExpanded = cardEl.classList.contains('is-expanded');
    const container = document.getElementById('diary-scrapbook-stream') || document.getElementById('diaryEntries');

    // Accordion: close any other currently expanded card
    if (container) {
      container.querySelectorAll('.scrapbook-sheet-card.is-expanded').forEach(c => {
        if (c !== cardEl) {
          c.classList.remove('is-expanded');
          const btn = c.querySelector('.scrapbook-toggle-btn');
          if (btn) {
            btn.setAttribute('aria-expanded', 'false');
            btn.querySelector('.btn-text').textContent = 'Read full note ♡';
            btn.querySelector('.btn-icon').textContent = '▼';
          }
        }
      });
    }

    const btn = cardEl.querySelector('.scrapbook-toggle-btn');

    if (isCurrentlyExpanded) {
      // Collapse card
      cardEl.classList.remove('is-expanded');
      if (btn) {
        btn.setAttribute('aria-expanded', 'false');
        btn.querySelector('.btn-text').textContent = 'Read full note ♡';
        btn.querySelector('.btn-icon').textContent = '▼';
      }
      this.expandedIndex = null;
    } else {
      // Expand card
      cardEl.classList.add('is-expanded');
      if (btn) {
        btn.setAttribute('aria-expanded', 'true');
        btn.querySelector('.btn-text').textContent = 'Close note';
        btn.querySelector('.btn-icon').textContent = '▲';
      }
      this.expandedIndex = idx;

      // Play sound effect if available
      if (typeof SoundEffects !== 'undefined') SoundEffects.play('pop');
    }
  },

  renderStream() {
    const container = document.getElementById('diary-scrapbook-stream') || document.getElementById('diaryEntries');
    if (!container) {
      console.warn('Diary container not found');
      return;
    }

    container.innerHTML = '';

    const combined = this.getCombinedEntries();
    const sortedDates = Object.keys(combined).sort();

    if (sortedDates.length === 0) {
      container.innerHTML = `
        <div style="padding: 40px 20px; text-align: center; color: var(--coklat-susu); font-family: 'Kalam', cursive; font-size: 1rem;">
          Belum ada catatan diary...
        </div>
      `;
      return;
    }

    sortedDates.forEach((dateStr, idx) => {
      const entry = combined[dateStr];
      const formattedDate = this.formatDateLabel(dateStr);
      const styleIdx = idx % 4; // Cycle through 4 paper variations

      const card = document.createElement('div');
      card.className = `scrapbook-sheet-card paper-style-${styleIdx}`;
      card.style.setProperty('--sheet-idx', idx);

      // Build story HTML with preserved line breaks
      const formattedStory = (entry.story || '')
        .split('\n\n')
        .map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`)
        .join('');

      // Variations decorations
      let decorHTML = '';
      if (styleIdx === 0) {
        decorHTML = `
          <div class="sheet-tape tape-top-left tape-pink-polka"></div>
          <span class="sheet-clip">📎</span>
          <span class="sheet-doodle-heart">💕</span>
        `;
      } else if (styleIdx === 1) {
        decorHTML = `
          <div class="sheet-tape tape-top-right tape-yellow-dots"></div>
          <span class="sheet-flower">🌸</span>
          <span class="sheet-sparkle">✨</span>
        `;
      } else if (styleIdx === 2) {
        decorHTML = `
          <div class="sheet-tape tape-top-left tape-pastel-green"></div>
          <div class="sheet-stamp"><span>🌙</span> POST</div>
          <span class="sheet-doodle-heart">🤎</span>
        `;
      } else if (styleIdx === 3) {
        decorHTML = `
          <div class="sheet-tape tape-corner-right tape-gingham"></div>
          <span class="sheet-clip">📎</span>
          <span class="sheet-doodle-heart">💕</span>
        `;
      }

      card.innerHTML = `
        <div class="sheet-binder-ring">
          <span class="ring-loop"></span>
          <span class="ring-hole"></span>
        </div>

        <div class="sheet-decorations">
          ${decorHTML}
        </div>

        <div class="sheet-inner-content">
          <h3 class="scrapbook-entry-date">${formattedDate}</h3>
          <div class="scrapbook-entry-story collapsed-preview">${formattedStory}</div>
          <button class="scrapbook-toggle-btn" aria-expanded="false">
            <span class="btn-text">Read full note ♡</span>
            <span class="btn-icon">▼</span>
          </button>
        </div>
      `;

      // Event listener for expand/collapse
      card.addEventListener('click', (e) => {
        // Prevent toggle if selecting text
        if (window.getSelection && window.getSelection().toString().length > 0) return;
        this.toggleEntry(card, idx);
      });

      container.appendChild(card);
    });
  }
};
