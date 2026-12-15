(function () {
  var MANUAL_KEY = 'innomethod-lang-manual';
  var SESSION_KEY = 'innomethod-lang-session';
  var LEGACY_KEY = 'innomethod-lang';

  var SK = {
    // Navigation, shared
    'Domů': 'Domov',
    'Expedice Karpaty': 'Expedícia Karpaty',
    'Strategie': 'Stratégia',
    'Otevřít menu': 'Otvoriť menu',
    'Sdružení měst a obcí Východní Moravy – CHKO Bílé Karpaty': 'Sdružení měst a obcí Východní Moravy – CHKO Biele Karpaty',

    // Expedice page: header and species tiles
    'Expedice Karpaty – karty objevitele': 'Expedícia Karpaty – karty objaviteľa',
    'Deset druhů savců, ptáků, obojživelníků, hmyzu a rostlin CHKO Bílé Karpaty na interaktivních kartách objevitele.':
      'Desať druhov cicavcov, vtákov, obojživelníkov, hmyzu a rastlín CHKO Biele Karpaty na interaktívnych kartách objaviteľa.',
    '🌿 Karty objevitele': '🌿 Karty objaviteľa',
    'Živočichové a rostliny CHKO Bílé Karpaty': 'Živočíchy a rastliny CHKO Biele Karpaty',
    'Vyberte si kartu a poznejte druhy, které žijí a rostou v Chráněné krajinné oblasti Bílé Karpaty.':
      'Vyberte si kartu a spoznajte druhy, ktoré žijú a rastú v Chránenej krajinnej oblasti Biele Karpaty.',
    'Savci': 'Cicavce',
    'Ptáci': 'Vtáky',
    'Obojživelníci': 'Obojživelníky',
    'Rostliny': 'Rastliny',
    'Otevřít kartu': 'Otvoriť kartu',

    // Species names
    'Vlk obecný': 'Vlk dravý',
    'Kočka divoká': 'Mačka divá',
    'Vydra říční': 'Vydra riečna',
    'Vlha pestrá': 'Včelárik zlatý',
    'Mlok skvrnitý': 'Salamandra škvrnitá',
    'Modrásek bahenní': 'Modráčik bahniskový',
    'Roháč obecný': 'Roháč veľký',
    'Tesařík alpský': 'Fuzáč alpský',
    'Lilie zlatohlavá': 'Ľalia zlatohlavá',

    // Expedice page: teacher section
    '🧭 Expedice Karpaty · pro učitele': '🧭 Expedícia Karpaty · pre učiteľov',
    'Karty do výuky ke stažení': 'Karty na vyučovanie na stiahnutie',
    'Karty zvířat a rostlin si můžete stáhnout, vytisknout na papír A3, vystřihnout podle obrysu a volně je používat při výuce, školních aktivitách i aktivitách v přírodě.':
      'Karty zvierat a rastlín si môžete stiahnuť, vytlačiť na papier A3, vystrihnúť podľa obrysu a voľne ich používať pri vyučovaní, školských aktivitách aj aktivitách v prírode.',
    'Stáhnout zde': 'Stiahnuť tu',
    'Stáhnout PDF': 'Stiahnuť PDF',
    'Kočka divoká + Vlha pestrá': 'Mačka divá + Včelárik zlatý',
    'Mlok skvrnitý + Vydra říční': 'Salamandra škvrnitá + Vydra riečna',
    'Modrásek bahenní + Roháč obecný': 'Modráčik bahniskový + Roháč veľký',
    'Lilie zlatohlavá + Vstavač vojenský': 'Ľalia zlatohlavá + Vstavač vojenský',
    'Náhled karty Vlk obecný': 'Náhľad karty Vlk dravý',
    'Náhled karty Kočka divoká a Vlha pestrá': 'Náhľad karty Mačka divá a Včelárik zlatý',
    'Náhled karty Mlok skvrnitý a Vydra říční': 'Náhľad karty Salamandra škvrnitá a Vydra riečna',
    'Náhled karty Modrásek bahenní a Roháč obecný': 'Náhľad karty Modráčik bahniskový a Roháč veľký',
    'Náhled karty Tesařík alpský': 'Náhľad karty Fuzáč alpský',
    'Náhled karty Lilie zlatohlavá a Vstavač vojenský': 'Náhľad karty Ľalia zlatohlavá a Vstavač vojenský',
    'Stáhnout PDF – Vlk obecný': 'Stiahnuť PDF – Vlk dravý',
    'Stáhnout PDF – Kočka divoká a Vlha pestrá': 'Stiahnuť PDF – Mačka divá a Včelárik zlatý',
    'Stáhnout PDF – Mlok skvrnitý a Vydra říční': 'Stiahnuť PDF – Salamandra škvrnitá a Vydra riečna',
    'Stáhnout PDF – Modrásek bahenní a Roháč obecný': 'Stiahnuť PDF – Modráčik bahniskový a Roháč veľký',
    'Stáhnout PDF – Tesařík alpský': 'Stiahnuť PDF – Fuzáč alpský',
    'Stáhnout PDF – Lilie zlatohlavá a Vstavač vojenský': 'Stiahnuť PDF – Ľalia zlatohlavá a Vstavač vojenský',
    'Na každé kartě je': 'Na každej karte je',
    '. Po naskenování mobilem nebo tabletem se otevře odpovídající digitální karta druhu na tomto webu – stejné karty najdete výše na této stránce.':
      '. Po naskenovaní mobilom alebo tabletom sa otvorí zodpovedajúca digitálna karta druhu na tomto webe – rovnaké karty nájdete vyššie na tejto stránke.',
    'Jak na to?': 'Ako na to?',
    'Stáhněte': 'Stiahnite',
    'Vyberte karty a stáhněte PDF soubory z nabídky výše.': 'Vyberte karty a stiahnite si súbory PDF z ponuky vyššie.',
    'Vytiskněte na A3': 'Vytlačte na A3',
    'Barevně, ve skutečné velikosti (100 %), aby QR kódy zůstaly dobře čitelné.': 'Farebne, v skutočnej veľkosti (100 %), aby QR kódy zostali dobre čitateľné.',
    'Vystřihněte podle obrysu': 'Vystrihnite podľa obrysu',
    'Stříhejte podél přerušované čáry, kterou označují nůžky.': 'Strihajte pozdĺž prerušovanej čiary, ktorú označujú nožnice.',
    'Používejte karty při výuce a aktivitách': 'Používajte karty pri vyučovaní a aktivitách',
    'Ve třídě, na chodbě, na školní zahradě i v terénu.': 'V triede, na chodbe, v školskej záhrade aj v teréne.',
    'Skenujte QR kódy pro digitální obsah': 'Skenujte QR kódy pre digitálny obsah',
    'Fotoaparát mobilu nebo tabletu otevře kartu druhu na webu.': 'Fotoaparát mobilu alebo tabletu otvorí kartu druhu na webe.',
    '💡 Tip pro učitele': '💡 Tip pre učiteľov',
    'Karty můžete volně využít při nejrůznějších aktivitách – jako poznávačku druhů, stopovací hru v okolí školy, skupinovou práci, nástěnku nebo podklad pro projektový den. Děti mohou karty rozmístit po třídě či venku a pomocí QR kódů o každém druhu zjistit víc.':
      'Karty môžete voľne využiť pri najrôznejších aktivitách – ako poznávačku druhov, stopovaciu hru v okolí školy, skupinovú prácu, nástenku alebo podklad na projektový deň. Deti môžu karty rozmiestniť po triede či vonku a pomocou QR kódov sa o každom druhu dozvedieť viac.',
    'Stáhnout celý návod (PDF)': 'Stiahnuť celý návod (PDF)',
    'Co budete potřebovat': 'Čo budete potrebovať',
    'tiskárnu': 'tlačiareň',
    'papír A3': 'papier A3',
    'nůžky': 'nožnice',
    'mobil nebo tablet': 'mobil alebo tablet',
    'připojení k internetu': 'pripojenie na internet',
    'Vytiskněte. Vystřihněte. Naskenujte. Objevujte.': 'Vytlačte. Vystrihnite. Naskenujte. Objavujte.',

    // Dabble page
    'Hry – Bílé Karpaty': 'Hry – Biele Karpaty',
    'Hry z Bílých Karpat – Karpaty Dabble a Karpaty Pexeso. Další hry postupně přibývají.': 'Hry z Bielych Karpát – Karpaty Dabble a Karpaty Pexeso. Ďalšie hry postupne pribúdajú.',
    'Hry z Bílých Karpat': 'Hry z Bielych Karpát',
    'Zahrajte si s rodinou nebo kamarády a poznávejte přírodu Bílých Karpat hrou. Hry budou postupně přibývat.': 'Zahrajte sa s rodinou alebo kamarátmi a spoznávajte prírodu Bielych Karpát hrou. Hry budú postupne pribúdať.',
    '4 varianty': '4 varianty',
    '3 sady': '3 sady',
    '4 sady': '4 sady',
    'Invazní druhy': 'Invázne druhy',
    'Otoč a najdi dvojice! Hledejte páry motýlů, ovocných stromů a invazních druhů z Bílých Karpat a u každé dvojice se dozvíte zajímavost.': 'Otoč a nájdi dvojice! Hľadajte páry motýľov, ovocných stromov a inváznych druhov z Bielych Karpát a pri každej dvojici sa dozviete zaujímavosť.',
    'Otoč a najdi dvojice! Hledejte páry motýlů a ovocných stromů z Bílých Karpat a u každé dvojice se dozvíte zajímavost.': 'Otoč a nájdi dvojice! Hľadajte páry motýľov a ovocných stromov z Bielych Karpát a pri každej dvojici sa dozviete zaujímavosť.',
    'Běžní motýli': 'Bežné motýle',
    'Motýli, které potkáte na každé louce': 'Motýle, ktoré stretnete na každej lúke',
    'Vzácní motýli': 'Vzácne motýle',
    'Poklady bělokarpatských luk': 'Poklady bielokarpatských lúk',
    'Ovocné stromy': 'Ovocné stromy',
    'Staré odrůdy z karpatských sadů': 'Staré odrody z karpatských sadov',
    'Hrát': 'Hrať',
    'Přepínání her': 'Prepínanie hier',
    'asi 5 minut': 'asi 5 minút',
    'od 6 let': 'od 6 rokov',
    'od 4 let': 'od 4 rokov',
    'Další hry připravujeme': 'Ďalšie hry pripravujeme',
    'Brzy tu přibudou nové hry z Bílých Karpat.': 'Čoskoro tu pribudnú nové hry z Bielych Karpát.',
    'Dabble – Bílé Karpaty': 'Dabble – Biele Karpaty',
    'Karpaty Dabble – hry na hledání stejných obrázků podle prostředí Bílých Karpat.':
      'Karpaty Dabble – hry na hľadanie rovnakých obrázkov podľa prostredia Bielych Karpát.',
    'Kdo první najde stejný obrázek? Čtyři varianty podle prostředí Bílých Karpat.':
      'Kto prvý nájde rovnaký obrázok? Štyri varianty podľa prostredia Bielych Karpát.',
    'Květinová louka': 'Kvetinová lúka',

    // Homepage
    'Bílé Karpaty – Poznej krajinu, druhy i kvíz': 'Biele Karpaty – Spoznaj krajinu, druhy aj kvíz',
    'Objevte Chráněnou krajinnou oblast Bílé Karpaty: karty druhů, život krajiny a interaktivní kvíz Poznej Bílé Karpaty.':
      'Objavte Chránenú krajinnú oblasť Biele Karpaty: karty druhov, život krajiny a interaktívny kvíz Spoznaj Biele Karpaty.',
    'Bílé Karpaty': 'Biele Karpaty',
    '🌿 Projekt INNOMETHOD · CHKO Bílé Karpaty': '🌿 Projekt INNOMETHOD · CHKO Biele Karpaty',
    'Chráníme biodiverzitu Bílých Karpat — s vámi': 'Chránime biodiverzitu Bielych Karpát — s vami',
    'Světově unikátní květnaté louky a vzácné druhy. Poznávejte je s námi – v terénu, hrou i online.': 'Svetovo unikátne kvetnaté lúky a vzácne druhy. Spoznávajte ich s nami – v teréne, hrou aj online.',
    'Přeshraniční projekt, který propojuje moderní technologie, terénní výzkum a veřejnost při ochraně přírody Bílých/Bielych Karpat.': 'Cezhraničný projekt, ktorý prepája moderné technológie, terénny výskum a verejnosť pri ochrane prírody Bílých/Bielych Karpát.',
    'Co na webu najdete': 'Čo na webe nájdete',
    'Deset druhů na kartách objevitele': 'Desať druhov na kartách objaviteľa',
    'Trasy s Karpíkem pro celou rodinu': 'Trasy s Karpíkom pre celú rodinu',
    'Dabble a pexeso z přírody': 'Dabble a pexeso z prírody',
    'Otestujte, co víte o Karpatech': 'Otestujte, čo viete o Karpatoch',
    'Orchidejová naučná stezka a jedno z největších nalezišť vstavačovitých rostlin v Bílých Karpatech.': 'Orchideový náučný chodník a jedno z najväčších nálezísk vstavačovitých rastlín v Bielych Karpatoch.',
    'Druhově bohatá louka na Horňácku, kterou po staletí utváří kosení a pastva.': 'Druhovo bohatá lúka na Horňácku, ktorú po stáročia formuje kosenie a pasenie.',
    'Jedna z nejcennějších luk jižní části Bílých Karpat s řadou vzácných rostlin i hmyzu.': 'Jedna z najcennejších lúk južnej časti Bielych Karpát s množstvom vzácnych rastlín aj hmyzu.',
    'Spolu s Jazevčím patří k loukám nejbohatším na druhy rostlin ve střední Evropě.': 'Spolu s Jazevčím patrí k lúkam najbohatším na druhy rastlín v strednej Európe.',
    'Kopaničiarska krajina luk, sadů a lesů na slovenské straně pohoří.': 'Kopaničiarska krajina lúk, sadov a lesov na slovenskej strane pohoria.',
    'Vyfoťte rostlinu nebo motýla a pomozte vědcům mapovat přírodu Bílých Karpat.': 'Odfoťte rastlinu alebo motýľa a pomôžte vedcom mapovať prírodu Bielych Karpát.',
    'Bílé Karpaty jsou domovem světově unikátních květnatých luk i vzácných druhů rostlin a živočichů. Projekt INNOMETHOD spojuje moderní technologie, terénní výzkum a osvětu, aby pomohl tuto krajinu chránit — a přiblížil ji vám. Poznávejte, objevujte a zapojte se do ochrany přírody, která to potřebuje.':
      'Biele Karpaty sú domovom svetovo unikátnych kvetnatých lúk aj vzácnych druhov rastlín a živočíchov. Projekt INNOMETHOD spája moderné technológie, terénny výskum a osvetu, aby pomohol túto krajinu chrániť — a priblížil ju vám. Spoznávajte, objavujte a zapojte sa do ochrany prírody, ktorá to potrebuje.',
    'Objevit druhy': 'Objaviť druhy',
    'Spustit kvíz': 'Spustiť kvíz',
    'Moderní technologie': 'Moderné technológie',
    '3D mapování, DNA analýzy a digitální nástroje pro ochranu přírody.': '3D mapovanie, analýzy DNA a digitálne nástroje na ochranu prírody.',
    'Pro školy i veřejnost': 'Pre školy aj verejnosť',
    'Karty objevitele, kvíz i komunitní mapování druhů pro každého.': 'Karty objaviteľa, kvíz aj komunitné mapovanie druhov pre každého.',
    'Hřeben Bílých Karpat při východu slunce': 'Hrebeň Bielych Karpát pri východe slnka',
    'druhů rostlin na jedné louce': 'druhov rastlín na jednej lúke',
    'Louky Bílých Karpat patří k nejbohatším na druhy rostlin v Evropě.': 'Lúky Bielych Karpát patria k najbohatším na druhy rastlín v Európe.',
    'O projektu INNOMETHOD': 'O projekte INNOMETHOD',
    'Krajina, kterou chráníme společně': 'Krajina, ktorú chránime spoločne',
    'INNOMETHOD je přeshraniční projekt zaměřený na ochranu biodiverzity v Bílých/Bielych Karpatech. Propojuje digitální technologie s terénním výzkumem a zapojuje místní odborníky, vědecké instituce i veřejnost. Na kartách objevitele poznáte druhy, které v Bílých Karpatech skutečně žijí, v kvízu si ověříte své znalosti a díky komunitnímu mapování na iNaturalist můžete sami přispět k ochraně této jedinečné krajiny.':
      'INNOMETHOD je cezhraničný projekt zameraný na ochranu biodiverzity v Bielych/Bílých Karpatoch. Prepája digitálne technológie s terénnym výskumom a zapája miestnych odborníkov, vedecké inštitúcie aj verejnosť. Na kartách objaviteľa spoznáte druhy, ktoré v Bielych Karpatoch skutočne žijú, v kvíze si overíte svoje vedomosti a vďaka komunitnému mapovaniu na iNaturalist môžete sami prispieť k ochrane tejto jedinečnej krajiny.',
    'Karty objevitele': 'Karty objaviteľa',
    'Deset druhů zpracovaných do přehledných interaktivních karet.': 'Desať druhov spracovaných do prehľadných interaktívnych kariet.',
    'Zobrazit karty': 'Zobraziť karty',
    'Zobrazit druhy': 'Zobraziť druhy',
    'Savci, ptáci, hmyz i rostliny': 'Cicavce, vtáky, hmyz aj rastliny',
    'Od vydry říční po vstavač vojenský — poznejte pestrost regionu.': 'Od vydry riečnej po vstavač vojenský — spoznajte pestrosť regiónu.',
    '🌾 Světově unikátní louky': '🌾 Svetovo unikátne lúky',
    'Louky, které stojí za ochranu': 'Lúky, ktoré stoja za ochranu',
    'Bílé/Biele Karpaty hostí několik z nejcennějších lučních rezervací v Evropě. Pět z nich představujeme blíže.':
      'Biele/Bílé Karpaty hostia niekoľko z najcennejších lúčnych rezervácií v Európe. Päť z nich vám predstavíme bližšie.',
    'Louka v NPR Čertoryje': 'Lúka v NPR Čertoryje',
    'Louka v NPR Zahrady pod Hájem': 'Lúka v NPR Zahrady pod Hájem',
    'Louka v NPR Jazevčí': 'Lúka v NPR Jazevčí',
    'Pohled na louky v NPR Porážky': 'Pohľad na lúky v NPR Porážky',
    'Krajina Holubyho kopanic': 'Krajina Holubyho kopaníc',
    'Čertoryje a její Orchidejová naučná stezka patří k nejvýznamnějším lučním lokalitám českých Bílých Karpat. Rozkvétá tu mimořádné množství vstavačovitých rostlin – od vstavače vojenského po prstnatce a vemeníky. Tato pestrost není náhoda: louky jsou po staletí šetrně koseny a spásány. Procházet se smí jen po značených cestách, přesná místa vzácných rostlin se veřejně nesdílí.':
      'Čertoryje a jej Orchideový náučný chodník patria k najvýznamnejším lúčnym lokalitám českých Bielych Karpát. Rozkvitá tu mimoriadne množstvo vstavačovitých rastlín – od vstavača vojenského po vstavačovce a vemenníky. Táto pestrosť nie je náhoda: lúky sú po stáročia šetrne kosené a spásané. Prechádzať sa smie len po značených chodníkoch, presné miesta vzácnych rastlín sa verejne nezdieľajú.',
    'Rozsáhlá druhově bohatá louka na Horňácku, propojená s tradiční krajinou a lidovou kulturou regionu. Její pestrá mozaika vznikla dlouhodobým šetrným hospodařením – kosením a pastvou, které místní generace praktikují po staletí. Zahrady pod Hájem jsou důkazem, že příroda a tradiční obhospodařování krajiny se nevylučují – naopak, jedno bez druhého by tahle krása nevznikla.':
      'Rozsiahla druhovo bohatá lúka na Horňácku, prepojená s tradičnou krajinou a ľudovou kultúrou regiónu. Jej pestrá mozaika vznikla dlhodobým šetrným hospodárením – kosením a pasením, ktoré miestne generácie praktizujú po stáročia. Zahrady pod Hájem sú dôkazom, že príroda a tradičné obhospodarovanie krajiny sa nevylučujú – naopak, jedno bez druhého by táto krása nevznikla.',
    'Národní přírodní rezervace Jazevčí patří mezi nejhodnotnější luční lokality v jižní části českých Bílých Karpat. Je domovem řady vzácných a citlivých druhů rostlin i hmyzu, jejichž přežití závisí na opatrném managementu. Návštěvníci jsou vítáni, ale přesná místa výskytu nejvzácnějších druhů se nezveřejňují – ochrana křehké rovnováhy má přednost před masovou turistikou.':
      'Národná prírodná rezervácia Jazevčí patrí medzi najhodnotnejšie lúčne lokality v južnej časti českých Bielych Karpát. Je domovom mnohých vzácnych a citlivých druhov rastlín aj hmyzu, ktorých prežitie závisí od opatrného manažmentu. Návštevníci sú vítaní, ale presné miesta výskytu najvzácnejších druhov sa nezverejňujú – ochrana krehkej rovnováhy má prednosť pred masovým turizmom.',
    'Nedaleko Jazevčí najdeme další cennou rezervaci – Porážky. Společně s Jazevčím a přírodní rezervací Machová tvoří soubor mimořádně hodnotných lučních biotopů jižních Bílých Karpat, patřících k nejbohatším na počet druhů rostlin na jednotku plochy ve střední Evropě. Křehká rovnováha mezi kosením, pastvou a ochranou vzácných druhů je tu klíčová.':
      'Neďaleko Jazevčí nájdeme ďalšiu cennú rezerváciu – Porážky. Spolu s Jazevčím a prírodnou rezerváciou Machová tvorí súbor mimoriadne hodnotných lúčnych biotopov južných Bielych Karpát, ktoré patria k najbohatším na počet druhov rastlín na jednotku plochy v strednej Európe. Krehká rovnováha medzi kosením, pasením a ochranou vzácnych druhov je tu kľúčová.',
    'Na slovenské straně pohoří se rozkládá Území evropského významu Holubyho kopanice, pojmenované po botaniku Jozefu Ľudovítu Holubym. Rozptýlená kopaničiarska krajina spojuje louky, sady, prameniště a lesy do jedinečné mozaiky biotopů sítě Natura 2000. Generace lidí tu hospodařily v souladu s krajinou – a právě toto soužití vytvořilo prostředí bohaté na druhy.':
      'Na slovenskej strane pohoria sa rozprestiera Územie európskeho významu Holubyho kopanice, pomenované po botanikovi Jozefovi Ľudovítovi Holubym. Rozptýlená kopaničiarska krajina spája lúky, sady, prameniská a lesy do jedinečnej mozaiky biotopov sústavy Natura 2000. Generácie ľudí tu hospodárili v súlade s krajinou – a práve toto spolužitie vytvorilo prostredie bohaté na druhy.',
    '🗺️ Mapová prohlížečka': '🗺️ Mapový prehliadač',
    'Prozkoumejte krajinu na interaktivní mapě': 'Preskúmajte krajinu na interaktívnej mape',
    'Podívejte se na mapové vrstvy a lokality projektu přímo zde na stránce.': 'Pozrite si mapové vrstvy a lokality projektu priamo tu na stránke.',
    'Mapová prohlížečka INNOMETHOD': 'Mapový prehliadač INNOMETHOD',
    'Otevřít mapu v novém okně →': 'Otvoriť mapu v novom okne →',
    'Objevování': 'Objavovanie',
    'Příroda': 'Príroda',
    'Poznání': 'Poznanie',
    '📱 Zapojte se': '📱 Zapojte sa',
    'Mapujte biodiverzitu s námi na iNaturalist': 'Mapujte biodiverzitu s nami na iNaturalist',
    'Staňte se součástí komunitního mapování druhů v Bílých Karpatech. Každá vaše fotografie rostliny, motýla nebo stopy pomáhá vědcům i ochráncům přírody lépe porozumět tomu, co se v krajině děje.':
      'Staňte sa súčasťou komunitného mapovania druhov v Bielych Karpatoch. Každá vaša fotografia rastliny, motýľa alebo stopy pomáha vedcom aj ochrancom prírody lepšie pochopiť, čo sa v krajine deje.',
    'Získat na Google Play': 'Získať na Google Play',
    'ZÍSKAT NA': 'ZÍSKAJTE NA',
    'Stáhnout v App Store': 'Stiahnuť v App Store',
    'STÁHNOUT V': 'STIAHNUŤ V',
    'Bílé Karpaty na Instagramu': 'Biele Karpaty na Instagrame',
    'Sledujte aktuality z terénu, nové druhy i zákulisí projektu INNOMETHOD.': 'Sledujte novinky z terénu, nové druhy aj zákulisie projektu INNOMETHOD.',
    'Vyberte si, kam vyrazíte dál': 'Vyberte si, kam sa vyberiete ďalej',
    'Prohlédněte si druhy Bílých Karpat, nebo si otestujte své znalosti v interaktivním kvízu.':
      'Pozrite si druhy Bielych Karpát alebo si otestujte svoje vedomosti v interaktívnom kvíze.',
    'Kvíz – Objevuj Bílé Karpaty': 'Kvíz – Objavuj Biele Karpaty',
    'Projekt podporují': 'Projekt podporujú',
    'Realizátoři': 'Realizátori',
    'Partneři': 'Partneri',
    'Projekt INNOMETHOD je spolufinancován Evropskou unií v rámci programu Interreg Slovensko – Česko.':
      'Projekt INNOMETHOD je spolufinancovaný Európskou úniou v rámci programu Interreg Slovensko – Česko.',

    // Kvíz page: launch card, exit dialog
    'Kvíz – Poznej Bílé Karpaty': 'Kvíz – Spoznaj Biele Karpaty',
    'Interaktivní kvíz Poznej Bílé Karpaty – 12 terénních výzev o přírodě CHKO Bílé Karpaty.':
      'Interaktívny kvíz Spoznaj Biele Karpaty – 12 terénnych výziev o prírode CHKO Biele Karpaty.',
    'Kvíz Poznej Bílé Karpaty': 'Kvíz Spoznaj Biele Karpaty',
    '🌿 Poznej Bílé Karpaty': '🌿 Spoznaj Biele Karpaty',
    'Mise: staň se objevitelem Bílých Karpat': 'Misia: staň sa objaviteľom Bielych Karpát',
    'Interaktivní kvíz s 12 terénními výzvami o přírodě CHKO Bílé Karpaty. Kvíz se otevře přes celou obrazovku.':
      'Interaktívny kvíz s 12 terénnymi výzvami o prírode CHKO Biele Karpaty. Kvíz sa otvorí na celú obrazovku.',
    '12 výzev': '12 výziev',
    'Časový limit u každé výzvy': 'Časový limit pri každej výzve',
    'Na konci zjistíš, jak dobře znáš Bílé Karpaty': 'Na konci zistíš, ako dobre poznáš Biele Karpaty',
    'Spustit kvíz →': 'Spustiť kvíz →',
    'Krajina Bílých Karpat': 'Krajina Bielych Karpát',
    'Ukončit kvíz?': 'Ukončiť kvíz?',
    'Tvůj postup se neuloží a kvíz začne příště od začátku.': 'Tvoj postup sa neuloží a kvíz začne nabudúce od začiatku.',
    'Ukončit kvíz': 'Ukončiť kvíz',
    'Pokračovat v kvízu': 'Pokračovať v kvíze',

    // Kvíz: questions and answers
    'Čeká tě 12 výzev.': 'Čaká ťa 12 výziev.',
    'Odpovědi zapisuj do své kartičky.': 'Odpovede si zapisuj do svojej kartičky.',
    'Za každou správnou odpověď získáš 1 bod.': 'Za každú správnu odpoveď získaš 1 bod.',
    'Přemýšlej, pozoruj a bav se.': 'Premýšľaj, pozoruj a zabav sa.',
    'Na konci zjistíš, jak dobře znáš Bílé Karpaty.': 'Na konci zistíš, ako dobre poznáš Biele Karpaty.',
    'Kde leží Bílé Karpaty?': 'Kde ležia Biele Karpaty?',
    'Vyber správné místo na mapě.': 'Vyber správne miesto na mape.',
    'Znáš orchidej?': 'Poznáš orchideu?',
    'Pouze jedna fotografie zobrazuje orchidej.': 'Iba jedna fotografia zobrazuje orchideu.',
    'Pravda nebo mýtus?': 'Pravda alebo mýtus?',
    'V Bílých Karpatech roste více než 40 druhů orchidejí.': 'V Bielych Karpatoch rastie viac ako 40 druhov orchideí.',
    'Kdo nežije v Bílých Karpatech?': 'Kto nežije v Bielych Karpatoch?',
    '🐺 Vlk obecný': '🐺 Vlk dravý',
    '🐃 Zubr evropský': '🐃 Zubor hrivnatý',
    '🦊 Liška obecná': '🦊 Líška hrdzavá',
    '🦌 Jelen evropský': '🦌 Jeleň lesný',
    'Které zvíře zanechalo tuto stopu?': 'Ktoré zviera zanechalo túto stopu?',
    'Pes domácí': 'Pes domáci',
    'Liška obecná': 'Líška hrdzavá',
    'Jak se jmenuje nejvyšší vrchol Bílých Karpat?': 'Ako sa volá najvyšší vrch Bielych Karpát?',
    'Velká Javořina': 'Veľká Javorina',
    'Velký Javorník': 'Veľký Javorník',
    'Co pomáhá zachovat druhově pestré louky?': 'Čo pomáha zachovať druhovo pestré lúky?',
    'Vyber dvě správné odpovědi.': 'Vyber dve správne odpovede.',
    'Šetrné kosení luk': 'Šetrné kosenie lúk',
    'Hnojení luk chemickými hnojivy': 'Hnojenie lúk chemickými hnojivami',
    'Pastva hospodářských zvířat': 'Pasenie hospodárskych zvierat',
    'Rozorání louky': 'Rozoranie lúky',
    'Najdi rozdíl': 'Nájdi rozdiel',
    '👉 Co je špatně a proč?': '👉 Čo je zle a prečo?',
    'Vzácné květiny se netrhají.': 'Vzácne kvety sa netrhajú.',
    'Zapamatuj si obrázek': 'Zapamätaj si obrázok',
    'Za chvíli tě čeká otázka — dobře se dívej!': 'O chvíľu ťa čaká otázka — dobre sa pozeraj!',
    'Kolik motýlů bylo na obrázku?': 'Koľko motýľov bolo na obrázku?',
    'Byly to můry, ne motýli': 'Boli to mory, nie motýle',
    'Více než 3': 'Viac ako 3',
    'Poznáš zvíře?': 'Poznáš zviera?',
    'Kalous ušatý': 'Myšiarka ušatá',
    'Puštík obecný': 'Sova obyčajná',
    'Co bys udělal?': 'Čo by si urobil?',
    'Našel jsi rostlinu, která vypadá jako vzácná…': 'Našiel si rastlinu, ktorá vyzerá ako vzácna…',
    'Utrhnu ji, abych zjistil, co to bylo.': 'Odtrhnem ju, aby som zistil, čo to bolo.',
    'Vyfotím ji a zkusím ji určit pomocí iNaturalistu.': 'Odfotím ju a skúsim ju určiť pomocou iNaturalistu.',
    'Přesadím ji doma do květináče.': 'Presadím ju doma do kvetináča.',
    'Kteří živočichové jsou pro Bílé Karpaty typičtí?': 'Ktoré živočíchy sú typické pre Biele Karpaty?',
    'Vyber 6 — každé správné zvíře = 1 bonusový bod.': 'Vyber 6 — každé správne zviera = 1 bonusový bod.',
    '🦋 Jasoň dymnivkový': '🦋 Jasoň chochlačkový',
    '🐞 Páchník hnědý': '🐞 Pižmovec hnedý',
    '🦋 Otakárek ovocný': '🦋 Vidlochvost ovocný',
    '🦎 Ještěrka zelená': '🦎 Jašterica zelená',
    '🦅 Orel mořský': '🦅 Orliak morský',
    '🐈 Kočka divoká': '🐈 Mačka divá',
    '🦅 Včelojed lesní': '🦅 Včelár lesný',
    'Vyhodnocení': 'Vyhodnotenie',
    'Jak jsi dopadl?': 'Ako si dopadol?',
    '🌿 Děkujeme': '🌿 Ďakujeme',
    'Děkujeme za účast!': 'Ďakujeme za účasť!',
    'Ukaž svou kartičku organizátorovi a získej razítko do své sběratelské karty!': 'Ukáž svoju kartičku organizátorovi a získaj pečiatku do svojej zberateľskej karty!',
    'Pozorovatel': 'Pozorovateľ',
    'Badatel': 'Bádateľ',
    'Objevitel': 'Objaviteľ',
    'Právě jsi začal objevovat přírodu Bílých Karpat.': 'Práve si začal objavovať prírodu Bielych Karpát.',
    'Přírodu Bílých Karpat už znáš opravdu dobře.': 'Prírodu Bielych Karpát už poznáš naozaj dobre.',
    'Gratulujeme! Získal jsi titul Objevitele Bílých Karpat.': 'Gratulujeme! Získal si titul Objaviteľa Bielych Karpát.',

    // Dobrodružství s Karpíkem
    'Dobrodružství': 'Dobrodružstvá',
    'Dobrodružství s Karpíkem – Bílé Karpaty': 'Dobrodružstvá s Karpíkom – Biele Karpaty',
    'Rodinné výpravy s Karpíkem do Bílých Karpat: hravé úkoly, příroda a dobrodružství na trasách Zahrady pod Hájem, Hostětín, Komňa – Zuvačov a Žítková.':
      'Rodinné výpravy s Karpíkom do Bielych Karpát: hravé úlohy, príroda a dobrodružstvo na trasách Zahrady pod Hájem, Hostětín, Komňa – Zuvačov a Žítková.',
    'Dobrodružství s Karpíkem': 'Dobrodružstvá s Karpíkom',
    'Objevujte společně Bílé Karpaty': 'Objavujte spoločne Biele Karpaty',
    'Maskot Karpík s holí a dalekohledem': 'Maskot Karpík s palicou a ďalekohľadom',
    'Poslechni si, co říká Karpík': 'Vypočuj si, čo hovorí Karpík',
    '„Ahoj, já jsem Karpík! Pojďte se mnou objevovat Bílé Karpaty. Čeká nás spousta dobrodružství!“':
      '„Ahoj, ja som Karpík! Poďte so mnou objavovať Biele Karpaty. Čaká nás veľa dobrodružstiev!“',
    'Klikni a poslechni si Karpíka': 'Klikni a vypočuj si Karpíka',
    'Karpíkovy výpravy': 'Karpíkove výpravy',
    'Kam vyrazíme za dobrodružstvím?': 'Kam vyrazíme za dobrodružstvom?',
    'Jak to funguje?': 'Ako to funguje?',
    'Karpík u rozcestníku ukazuje směr': 'Karpík pri rázcestníku ukazuje smer',
    'Rodinné výpravy po Bílých Karpatech, na kterých děti poznávají přírodu a plní hravé úkoly.':
      'Rodinné výpravy po Bielych Karpatoch, na ktorých deti spoznávajú prírodu a plnia hravé úlohy.',
    'Vyberte si dobrodružství':
      'Vyberte si dobrodružstvo',
    'Vyberte si trasu níže. Stačí telefon a chuť objevovat.':
      'Vyberte si trasu nižšie. Stačí telefón a chuť objavovať.',
    'Najdete ho na začátku trasy, přesné místo je uvedeno v jejím detailu.':
      'Nájdete ho na začiatku trasy, presné miesto je uvedené v jej detaile.',
    'Objevujte a hrajte si':
      'Objavujte a hrajte sa',
    'Karpík vás provede zastaveními s hravými úkoly a přírodními zajímavostmi.':
      'Karpík vás prevedie zastaveniami s hravými úlohami a prírodnými zaujímavosťami.',
    'Získejte symbol dobrodružství':
      'Získajte symbol dobrodružstva',
    'Na konci trasy si do telefonu uložíte jedinečný symbol na památku.':
      'Na konci trasy si do telefónu uložíte jedinečný symbol na pamiatku.',
    'Sbírejte symboly a staňte se strážcem Bílých Karpat':
      'Zbierajte symboly a staňte sa strážcom Bielych Karpát',
    'Za čtyři symboly z různých tras dostanete na výdejním místě odměnu.':
      'Za štyri symboly z rôznych trás dostanete na výdajnom mieste odmenu.',
    'Krajinou starých sadů a bělokarpatských luk, kde na malé objevitele čekají rostliny, zvířata i přírodní překvapení.':
      'Krajinou starých sadov a bielokarpatských lúk, kde na malých objaviteľov čakajú rastliny, zvieratá aj prírodné prekvapenia.',
    'Kolem dřevěných soch v krajině až do přírodní zahrady, kde se dá objevovat i hrát.':
      'Okolo drevených sôch v krajine až do prírodnej záhrady, kde sa dá objavovať aj hrať.',
    'Z Komně k tajemné zřícenině Zuvačova, kolem zelené Modré vody, ukrytých pramenů a starého javoru.':
      'Z Komne k tajomnej zrúcanine Zuvačova, okolo zelenej Modrej vody, ukrytých prameňov a starého javora.',
    'Karpík připravil pro malé i velké dobrodruhy výlety po loukách, lesích a starých sadech. Cestou budete hledat rostliny a zvířata, plnit úkoly a zjistíte, že největší dobrodružství začíná venku.':
      'Karpík pripravil pre malých aj veľkých dobrodruhov výlety po lúkach, lesoch a starých sadoch. Cestou budete hľadať rastliny a zvieratá, plniť úlohy a zistíte, že najväčšie dobrodružstvo sa začína vonku.',
    'Jaké dobrodružství s Karpíkem vyberete?': 'Aké dobrodružstvo s Karpíkom si vyberiete?',
    'Staré sady a louky v Zahradách pod Hájem': 'Staré sady a lúky v Zahradách pod Hájem',
    'Polní cesta do Hostětína': 'Poľná cesta do Hostětína',
    'Zřícenina Zuvačova ve stínu starého javoru': 'Zrúcanina Zuvačova v tieni starého javora',

    // Dobrodružství: Hostětín route detail
    'Hostětín – Sochy v krajině · Dobrodružství s Karpíkem': 'Hostětín – Sochy v krajine · Dobrodružstvá s Karpíkom',
    'Rodinná výprava s Karpíkem v Hostětíně: od soch v krajině až do přírodní zahrady Centra Veronica. 5 zastavení, 2,4 km, přibližně 1 hodina.':
      'Rodinná výprava s Karpíkom v Hostětíne: od sôch v krajine až do prírodnej záhrady Centra Veronica. 5 zastavení, 2,4 km, približne 1 hodina.',
    'Hostětín – Sochy v krajině': 'Hostětín – Sochy v krajine',
    'Od soch v krajině až do přírodní zahrady': 'Od sôch v krajine až do prírodnej záhrady',
    'Co společně objevíte?': 'Čo spoločne objavíte?',
    'Děti vyrážejí s Karpíkem na výpravu': 'Deti vyrážajú s Karpíkom na výpravu',
    'Cesta Hostětínem bude plná malých objevů. S Karpíkem se zastavíte u neobvyklých': 'Cesta Hostětínom bude plná malých objavov. S Karpíkom sa zastavíte pri nezvyčajných',
    'Soch v krajině': 'Sochách v krajine',
    ', rozhlédnete se po loukách a stromech a nakonec společně zamíříte do': ', rozhliadnete sa po lúkach a stromoch a nakoniec spoločne zamierite do',
    'přírodní zahrady': 'prírodnej záhrady',
    'u Centra Veronica.': 'pri Centre Veronica.',
    'u Centra Veronica. Celou trasu si zobrazíte v mobilním telefonu a na jednotlivých zastaveních se společně s Karpíkem pustíte do hravých úkolů. V přírodní zahradě pak dokončíte poslední hru a společně objevíte symbol celé hostětínské výpravy, který si uložíte do své sbírky.':
      'pri Centre Veronica. Celú trasu si zobrazíte v mobilnom telefóne a na jednotlivých zastaveniach sa spolu s Karpíkom pustíte do hravých úloh. V prírodnej záhrade potom dokončíte poslednú hru a spoločne objavíte symbol celej hostětínskej výpravy, ktorý si uložíte do svojej zbierky.',
    'Trasa dobrodružství': 'Trasa dobrodružstva',
    '5 zastavení · 2,4 km · přibližně 1 hod.': '5 zastavení · 2,4 km · približne 1 hod.',
    'Převýšení:': 'Prevýšenie:',
    'Stoupání': 'Stúpanie',
    'Klesání': 'Klesanie',
    'Sezónnost:': 'Sezónnosť:',
    'celoroční návštěva': 'celoročná návšteva',
    'obecní úřad Hostětín': 'obecný úrad Hostětín',
    'Cíl:': 'Cieľ:',
    'Přírodní zahrada v Hostětíně': 'Prírodná záhrada v Hostětíne',
    'Náročnost:': 'Náročnosť:',
    'lehká': 'ľahká',
    'pro rodiny s dětmi': 'pre rodiny s deťmi',
    'Malovaná krajina u Hostětína se sochou na louce': 'Maľovaná krajina pri Hostětíne so sochou na lúke',
    'Polní cesta nad Hostětínem s výhledem na obec a kopce Bílých Karpat': 'Poľná cesta nad Hostětínom s výhľadom na obec a kopce Bielych Karpát',
    'Dřevěná socha pastýře s holí v lese u Hostětína': 'Drevená socha pastiera s palicou v lese pri Hostětíne',
    'Mapa trasy Hostětín – Sochy v krajině': 'Mapa trasy Hostětín – Sochy v krajine',
    'Objevte tajemství Masarykova dubu': 'Objavte tajomstvo Masarykovho duba',
    'Hradská niva u Bojkovic': 'Hradská niva pri Bojkoviciach',
    'Láká vás příběh starého stromu? Vydejte se s Karpíkem tam, kde kdysi šuměl rozlehlý dubový háj. Na výpravě zjistíte:':
      'Láka vás príbeh starého stromu? Vydajte sa s Karpíkom tam, kde kedysi šumel rozľahlý dubový háj. Na výprave zistíte:',
    'co ukrývají mohyly dávných Slovanů,': 'čo ukrývajú mohyly dávnych Slovanov,',
    'kdo sedával pod korunou obrovského dubu,': 'kto sedával pod korunou obrovského duba,',
    'co se starému stromu stalo za velké bouřky.': 'čo sa so starým stromom stalo počas veľkej búrky.',
    'Ilustrace starého dubu s dutinou a suchou větví na louce': 'Ilustrácia starého duba s dutinou a suchou vetvou na lúke',
    'Start dobrodružství s Karpíkem': 'Štart dobrodružstva s Karpíkom',
    'Naskenujte QR kód na informační tabuli u autobusové zastávky.': 'Naskenujte QR kód na informačnej tabuli pri autobusovej zastávke.',
    'Kód je označen logem Innomethod.': 'Kód je označený logom Innomethod.',
    'Prodlužte si výlet kolem Hostětína': 'Predĺžte si výlet okolo Hostětína',
    'Máte ještě chuť pokračovat? Vydejte se na 6 km dlouhou naučnou a vycházkovou stezku Naokolo Hostětína. Zavede vás do okolní krajiny a přiblíží, jak se tu dříve žilo a pracovalo, co lidé pěstovali nebo jak děti trávily čas na pastvě. Cestou nechybí ani pěkné výhledy do krajiny.':
      'Máte ešte chuť pokračovať? Vydajte sa na 6 km dlhý náučný a vychádzkový chodník Naokolo Hostětína. Zavedie vás do okolitej krajiny a priblíži, ako sa tu kedysi žilo a pracovalo, čo ľudia pestovali alebo ako deti trávili čas na pastve. Cestou nechýbajú ani pekné výhľady do krajiny.',
    'Zastavte se v Centru Veronica': 'Zastavte sa v Centre Veronica',
    'Po výpravě si můžete ještě odpočinout v přírodní zahradě Centra Veronica. Děti tu mohou dál objevovat zahradu – je zde například potok, krtčí nora, hmyzí domečky, vrbové prvky nebo dřevěný xylofon.':
      'Po výprave si môžete ešte oddýchnuť v prírodnej záhrade Centra Veronica. Deti tu môžu ďalej objavovať záhradu – je tu napríklad potok, krtia nora, hmyzie domčeky, vŕbové prvky alebo drevený xylofón.',
    'Zpět na seznam tras': 'Späť na zoznam trás',
    'Navigujte se na start dobrodružství': 'Navigujte sa na štart dobrodružstva',
    'obecní úřad Hostětín · navigace z vaší polohy v Mapy.com': 'obecný úrad Hostětín · navigácia z vašej polohy v Mapy.com',
    'obecní úřad Velká nad Veličkou · navigace z vaší polohy v Mapy.com': 'obecný úrad Velká nad Veličkou · navigácia z vašej polohy v Mapy.com',
    'obecní úřad Žítková · navigace z vaší polohy v Mapy.com': 'obecný úrad Žítková · navigácia z vašej polohy v Mapy.com',
    'obecní úřad Komňa · navigace z vaší polohy v Mapy.com': 'obecný úrad Komňa · navigácia z vašej polohy v Mapy.com',
    'Spustit navigaci': 'Spustiť navigáciu',
    'Poznejte Komňu': 'Spoznajte Komňu',
    'Poznejte Zahrady pod Hájem': 'Spoznajte Zahrady pod Hájem',
    'Poznejte Žítkovou': 'Spoznajte Žítkovú',
    'Závěr výpravy': 'Záver výpravy',
    'Bonusová výprava': 'Bonusová výprava',
    'Strom a paměť krajiny': 'Strom a pamäť krajiny',
    'Co si vzala příroda zpět': 'Čo si vzala príroda späť',
    'Hra navíc po dokončení úkolů': 'Hra navyše po dokončení úloh',
    'Poznejte Hostětín': 'Spoznajte Hostětín',
    'ještě před cestou': 'ešte pred cestou',
    'Úkoly na trase': 'Úlohy na trase',
    'Vyberte si úkol na trase:': 'Vyberte si úlohu na trase:',
    'Úkol 1': 'Úloha 1',
    'Úkol 2': 'Úloha 2',
    'Úkol 3': 'Úloha 3',
    'Úkol 4': 'Úloha 4',
    'Úkol 5': 'Úloha 5',

    // Dobrodružství: shared route detail labels
    'Start / cíl:': 'Štart / cieľ:',
    'střední, kopcovitá krajina s klesáním i stoupáním': 'stredná, kopcovitá krajina s klesaním aj stúpaním',
    'pro rodiny s dětmi zvyklými na procházky': 'pre rodiny s deťmi zvyknutými na prechádzky',
    'ideálně od jara do podzimu': 'ideálne od jari do jesene',
    'Naskenujte QR kód na informační tabuli u obecního úřadu.': 'Naskenujte QR kód na informačnej tabuli pri obecnom úrade.',
    'Detail trasy →': 'Detail trasy →',

    // Dobrodružství: Zahrady pod Hájem route detail
    'Zahrady pod Hájem – Horňácko · Dobrodružství s Karpíkem': 'Zahrady pod Hájem – Horňácko · Dobrodružstvá s Karpíkom',
    'Rodinná výprava s Karpíkem do Zahrad pod Hájem u Velké nad Veličkou: staré ovocné sady, pestré louky a lesy Horňácka. 5 zastavení, 6 km, přibližně 2 hodiny.':
      'Rodinná výprava s Karpíkom do Zahrad pod Hájem pri Veľkej nad Veličkou: staré ovocné sady, pestré lúky a lesy Horňácka. 5 zastavení, 6 km, približne 2 hodiny.',
    'Zahrady pod Hájem – Horňácko': 'Zahrady pod Hájem – Horňácko',
    'Mezi starými sady a rozkvetlými loukami': 'Medzi starými sadmi a rozkvitnutými lúkami',
    'Vydejte se s Karpíkem do Zahrad pod Hájem, kde se mezi starými ovocnými sady, pestrými loukami a lesy ukrývá spousta přírodních překvapení. Společně budete pátrat po zdejších rostlinách a zvířatech, poznávat staré ovocné odrůdy a objevovat, jak lidé po generace utvářeli krajinu Horňácka. Celou trasu si zobrazíte v mobilním telefonu a na jednotlivých zastaveních se společně s Karpíkem pustíte do hravých úkolů. Na konci výpravy pak objevíte její symbol, který si uložíte do své sbírky Bílých Karpat.':
      'Vydajte sa s Karpíkom do Zahrad pod Hájem, kde sa medzi starými ovocnými sadmi, pestrými lúkami a lesmi ukrýva množstvo prírodných prekvapení. Spoločne budete pátrať po tunajších rastlinách a zvieratách, spoznávať staré ovocné odrody a objavovať, ako ľudia po generácie formovali krajinu Horňácka. Celú trasu si zobrazíte v mobilnom telefóne a na jednotlivých zastaveniach sa spolu s Karpíkom pustíte do hravých úloh. Na konci výpravy potom objavíte jej symbol, ktorý si uložíte do svojej zbierky Bielych Karpát.',
    'Mapa trasy Zahrady pod Hájem': 'Mapa trasy Zahrady pod Hájem',
    '5 zastavení · 6 km · přibližně 2 hod.': '5 zastavení · 6 km · približne 2 hod.',
    'Staré ovocné stromy na rozkvetlé louce v Zahradách pod Hájem': 'Staré ovocné stromy na rozkvitnutej lúke v Zahradách pod Hájem',
    'obecní úřad Velká nad Veličkou': 'obecný úrad Velká nad Veličkou',
    'Kam se ještě podívat?': 'Kam sa ešte pozrieť?',
    'Za tajemstvím opevněného kostela ve Velké nad Veličkou': 'Za tajomstvom opevneného kostola vo Veľkej nad Veličkou',
    'Zastavte se u kostela sv. Máří Magdalény, který ukrývá neobvyklé svědectví o minulosti Horňácka. Obklopuje ho stará hradební zeď se střílnami, za kterou kdysi místní obyvatelé hledali ochranu před nepřáteli. Dokážete střílny ve zdi objevit?':
      'Zastavte sa pri kostole sv. Márie Magdalény, ktorý ukrýva nezvyčajné svedectvo o minulosti Horňácka. Obklopuje ho stará hradbová stena so strieľňami, za ktorou kedysi miestni obyvatelia hľadali ochranu pred nepriateľmi. Dokážete strieľne v múre objaviť?',
    'Objevte větrný mlýn v Kuželově': 'Objavte veterný mlyn v Kuželove',
    'Vydejte se k historickému větrnému mlýnu z roku 1842, který patří k nejzajímavějším památkám Horňácka. Nahlédněte do jeho útrob a objevte, jak se kdysi pomocí větru mlelo obilí na mouku. Při prohlídce poznáte také život a hospodaření našich předků.':
      'Vydajte sa k historickému veternému mlynu z roku 1842, ktorý patrí k najzaujímavejším pamiatkam Horňácka. Nahliadnite do jeho útrob a objavte, ako sa kedysi pomocou vetra mlelo obilie na múku. Pri prehliadke spoznáte aj život a hospodárenie našich predkov.',

    // Dobrodružství: Komňa route detail
    'Komňa – Modrá voda – Zuvačov · Dobrodružství s Karpíkem': 'Komňa – Modrá voda – Zuvačov · Dobrodružstvá s Karpíkom',
    'Rodinná výprava s Karpíkem z Komně k zelené Modré vodě, zřícenině hradu Zuvačov a studánce Růženka. 5 zastavení, 7 km, přibližně 2 hodiny 15 minut.':
      'Rodinná výprava s Karpíkom z Komne k zelenej Modrej vode, zrúcanine hradu Zuvačov a studničke Růženka. 5 zastavení, 7 km, približne 2 hodiny 15 minút.',
    'Komňa – Modrá voda – Zuvačov': 'Komňa – Modrá voda – Zuvačov',
    'Od zelené Modré vody až k tajemnému hradnímu pánovi': 'Od zelenej Modrej vody až k tajomnému hradnému pánovi',
    'Komňa je malá bělokarpatská obec s bohatou historií, starými domy, kostelem i připomínkami tradičního života na vesnici. Z jejího středu se s Karpíkem vydáte ven do krajiny, kde se postupně střídají louky, lesy, prameny i kamenitá místa. Cestou objevíte zvláštní zelenou hladinu':
      'Komňa je malá bielokarpatská obec s bohatou históriou, starými domami, kostolom aj pripomienkami tradičného života na dedine. Z jej stredu sa s Karpíkom vydáte von do krajiny, kde sa postupne striedajú lúky, lesy, pramene aj kamenisté miesta. Cestou objavíte zvláštnu zelenú hladinu',
    'Modré vody': 'Modrej vody',
    'v bývalém lomu, pozůstatky': 'v bývalom lome, pozostatky',
    'hradu Zuvačov': 'hradu Zuvačov',
    ', které dnes téměř splývají s lesem, a nenápadně ukrytou studánku Růženku. Celou trasu si zobrazíte v mobilním telefonu a jednotlivá zastavení vám pomohou všimnout si míst, přírody a příběhů, které byste při obyčejné procházce možná přehlédli. Na konci trasy společně objevíte symbol celé výpravy, který si uložíte do své sbírky.':
      ', ktoré dnes takmer splývajú s lesom, a nenápadne ukrytú studničku Růženku. Celú trasu si zobrazíte v mobilnom telefóne a jednotlivé zastavenia vám pomôžu všimnúť si miesta, prírodu a príbehy, ktoré by ste pri obyčajnej prechádzke možno prehliadli. Na konci trasy spoločne objavíte symbol celej výpravy, ktorý si uložíte do svojej zbierky.',
    'Mapa trasy Komňa – Modrá voda – Zuvačov': 'Mapa trasy Komňa – Modrá voda – Zuvačov',
    '5 zastavení · 7 km · přibližně 2 hod. 15 min.': '5 zastavení · 7 km · približne 2 hod. 15 min.',
    'Zbytky kamenné hradby Zuvačova pod korunou starého stromu': 'Zvyšky kamennej hradby Zuvačova pod korunou starého stromu',
    'obecní úřad Komňa': 'obecný úrad Komňa',
    'Kam se dále v Komni podívat?': 'Kam sa ešte v Komni pozrieť?',
    'Nahlédněte do obydlí zvěrokleštiče': 'Nahliadnite do obydlia zverokleštiča',
    'V Komni můžete navštívit také památkově chráněný domek zvěrokleštiče z roku 1850. Připomíná dnes už zaniklé řemeslo i způsob života na venkově v minulosti.':
      'V Komni môžete navštíviť aj pamiatkovo chránený domček zverokleštiča z roku 1850. Pripomína dnes už zaniknuté remeslo aj spôsob života na vidieku v minulosti.',
    'Zastavte se v Památníku J. A. Komenského': 'Zastavte sa v Pamätníku J. A. Komenského',
    'Chcete poznat Komňu ještě o něco víc? Nahlédněte do Památníku J. A. Komenského, který najdete v historické sýpce z roku 1774. Expozice připomíná historii obce i osobnost Jana Amose Komenského, s jehož jménem je Komňa tradičně spojována.':
      'Chcete spoznať Komňu ešte o niečo viac? Nahliadnite do Pamätníka J. A. Komenského, ktorý nájdete v historickej sýpke z roku 1774. Expozícia pripomína históriu obce aj osobnosť Jána Amosa Komenského, s ktorého menom sa Komňa tradične spája.',

    // Dobrodružství: Žítková route detail
    'Žítková – Moravské Kopanice · Dobrodružství s Karpíkem': 'Žítková – Moravské Kopanice · Dobrodružstvá s Karpíkom',
    'Rodinná výprava s Karpíkem krajinou Moravských Kopanic: dřevěná zvonička, stopy zvířat, kopaničářské kroje a příběhy starých chalup. 5 zastavení, 5,4 km, přibližně 2 hodiny.':
      'Rodinná výprava s Karpíkom krajinou Moravských Kopaníc: drevená zvonička, stopy zvierat, kopaničiarske kroje a príbehy starých chalúp. 5 zastavení, 5,4 km, približne 2 hodiny.',
    'Žítková – Moravské Kopanice': 'Žítková – Moravské Kopanice',
    'Po stopách života na Moravských Kopanicích': 'Po stopách života na Moravských Kopaniciach',
    'Vydejte se s Karpíkem do krajiny': 'Vydajte sa s Karpíkom do krajiny',
    'Moravských Kopanic': 'Moravských Kopaníc',
    ', kde se mezi loukami a kopci ukrývají staré chalupy a příběhy dávných časů. Společně se zastavíte u dřevěné zvoničky, vydáte se po stopách zvířat, poznáte tradiční kopaničářské kroje a nahlédnete do života lidí, kteří zde kdysi hospodařili. Celou trasu si zobrazíte v mobilním telefonu a na jednotlivých zastaveních se společně s Karpíkem pustíte do hravých úkolů. Na konci putování odhalíte malé překvapení z kopaničářské chalupy – symbol celé žítkovské výpravy, který si uložíte do své sbírky.':
      ', kde sa medzi lúkami a kopcami ukrývajú staré chalupy a príbehy dávnych čias. Spoločne sa zastavíte pri drevenej zvoničke, vydáte sa po stopách zvierat, spoznáte tradičné kopaničiarske kroje a nahliadnete do života ľudí, ktorí tu kedysi hospodárili. Celú trasu si zobrazíte v mobilnom telefóne a na jednotlivých zastaveniach sa spolu s Karpíkom pustíte do hravých úloh. Na konci putovania odhalíte malé prekvapenie z kopaničiarskej chalupy – symbol celej žítkovskej výpravy, ktorý si uložíte do svojej zbierky.',
    'Mapa trasy Žítková – Moravské Kopanice': 'Mapa trasy Žítková – Moravské Kopanice',
    '5 zastavení · 5,4 km · přibližně 2 hod.': '5 zastavení · 5,4 km · približne 2 hod.',
    'Dřevěná zvonička na louce v Žítkové': 'Drevená zvonička na lúke v Žítkovej',
    'obecní úřad Žítková': 'obecný úrad Žítková',
    'ideálně od jara do podzimu, v zimě hrozí na trase náledí': 'ideálne od jari do jesene, v zime hrozí na trase poľadovica',
    'Kam se ještě na Žítkové podívat?': 'Kam sa ešte v Žítkovej pozrieť?',
    'Muzeum poslední žítkovské bohyně': 'Múzeum poslednej žítkovskej bohyne',
    'Navštivte původní chalupu Irmy Gabrhelové, poslední žítkovské bohyně, a poznejte příběhy žen, které se proslavily lidovým léčitelstvím a věštěním. Muzeum nabízí komentovanou prohlídku přibližující jejich život i tradice Moravských Kopanic.':
      'Navštívte pôvodnú chalupu Irmy Gabrhelovej, poslednej žítkovskej bohyne, a spoznajte príbehy žien, ktoré sa preslávili ľudovým liečiteľstvom a veštením. Múzeum ponúka komentovanú prehliadku približujúcu ich život aj tradície Moravských Kopaníc.',
    'Více o muzeu': 'Viac o múzeu',
    'Sýr Od Kapličky – ovčí farma': 'Syr Od Kapličky – ovčia farma',
    'Jen kousek od muzea se můžete zastavit na ovčí farmě, kde se tradičně vyrábějí ovčí sýry a další mléčné výrobky. Ochutnejte místní speciality, dopřejte si malé občerstvení a poznejte další kousek života na Moravských Kopanicích.':
      'Len kúsok od múzea sa môžete zastaviť na ovčej farme, kde sa tradične vyrábajú ovčie syry a ďalšie mliečne výrobky. Ochutnajte miestne špeciality, doprajte si malé občerstvenie a spoznajte ďalší kúsok života na Moravských Kopaniciach.',
    'Farma na Facebooku': 'Farma na Facebooku',
    'Žítková': 'Žítková',
    'Žítková · 5,4 km · 2 hod.': 'Žítková · 5,4 km · 2 hod.',
    'Krajinou Moravských Kopanic k dřevěné zvoničce, po stopách zvířat a za příběhy starých kopaničářských chalup.':
      'Krajinou Moravských Kopaníc k drevenej zvoničke, po stopách zvierat a za príbehmi starých kopaničiarskych chalúp.',
    'Louky a chalupy v kopcích Moravských Kopanic u Žítkové': 'Lúky a chalupy v kopcoch Moravských Kopaníc pri Žítkovej',

    // Species cards: shared labels
    'KARTA OBJEVITELE': 'KARTA OBJAVITEĽA',
    'POSLECHNI SI PŘÍBĚH': 'VYPOČUJ SI PRÍBEH',
    'POZASTAVIT PŘÍBĚH': 'POZASTAVIŤ PRÍBEH',
    'Audiopříběh o tomto druhu.': 'Audiopríbeh o tomto druhu.',
    'Úkol inspirovaný příběhem.': 'Úloha inšpirovaná príbehom.',
    'Vyber si věkovou kategorii:': 'Vyber si vekovú kategóriu:',
    '5–10 let': '5–10 rokov',
    '7–10 let': '7–10 rokov',
    '11–15 let': '11–15 rokov',
    'ZÁKLADNÍ INFORMACE': 'ZÁKLADNÉ INFORMÁCIE',
    'ZAŘAZENÍ': 'ZARADENIE',
    'Délka těla': 'Dĺžka tela',
    'Délka života': 'Dĺžka života',
    'Délka života dospělce': 'Dĺžka života dospelého jedinca',
    'Výška v kohoutku': 'Výška v kohútiku',
    'Hmotnost': 'Hmotnosť',
    'Velikost': 'Veľkosť',
    'Vývoj larev': 'Vývin lariev',
    'Doba páření': 'Obdobie párenia',
    'Období letu': 'Obdobie letu',
    'Rozpětí křídel': 'Rozpätie krídel',
    'Barva křídel': 'Farba krídel',
    'Doba květu': 'Čas kvitnutia',
    'Barva květu': 'Farba kvetu',
    'Oddělení: krytosemenné': 'Oddelenie: krytosemenné',
    'Třída: savci': 'Trieda: cicavce',
    'Třída: ptáci': 'Trieda: vtáky',
    'Třída: obojživelník': 'Trieda: obojživelníky',
    'Třída: hmyz': 'Trieda: hmyz',
    'Třída: jednoděložné': 'Trieda: jednoklíčnolistové',
    'Řád: šelmy': 'Rad: šelmy',
    'Řád: srostloprstí': 'Rad: krakľotvaré',
    'Řád: ocasatí': 'Rad: chvostnatce',
    'Řád: motýli': 'Rad: motýle',
    'Řád: brouci': 'Rad: chrobáky',
    '12–16 let': '12–16 rokov',
    '15-20 let': '15-20 rokov',
    '10-15 let': '10-15 rokov',
    '3-5 let': '3-5 rokov',
    'až 7 let': 'až 7 rokov',
    '2-4 týdny': '2-4 týždne',
    '1–3 dny': '1–3 dni',
    'několik týdnů': 'niekoľko týždňov',
    'pár dní -týden': 'pár dní – týždeň',
    'konec zimy/jaro': 'koniec zimy/jar',
    'konec V-VIII': 'koniec V-VIII',

    // Card: Vlk obecný
    'Vlk obecný – Karta objevitele': 'Vlk dravý – Karta objaviteľa',
    'Ilustrace druhu Vlk obecný': 'Ilustrácia druhu Vlk dravý',
    'Vlk je největší zástupce psovitých šelem žijící volně v našich lesích. Je plachý a velmi inteligentní.':
      'Vlk je najväčší zástupca psovitých šeliem, ktorý žije voľne v našich lesoch. Je plachý a veľmi inteligentný.',
    'Čeleď: psovití': 'Čeľaď: psovité',
    'Druh: vlk obecný': 'Druh: vlk dravý',
    'CHKO Bílé Karpaty tvoří důležitý migrační koridor vlků mezi slovenskými pohořími a Moravou.':
      'CHKO Biele Karpaty tvorí dôležitý migračný koridor vlkov medzi slovenskými pohoriami a Moravou.',
    'Mapa rozšíření druhu Canis lupus dle záznamů v ND OP': 'Mapa rozšírenia druhu Canis lupus podľa záznamov v ND OP',
    'Mapa rozšíření druhu Canis lupus dle záznamů': 'Mapa rozšírenia druhu Canis lupus podľa záznamov',

    // Card: Kočka divoká
    'Kočka divoká – Karta objevitele': 'Mačka divá – Karta objaviteľa',
    'Ilustrace druhu Kočka divoká': 'Ilustrácia druhu Mačka divá',
    'Kočka žije skrytě v lesích, je velmi obezřetná a patří mezi vzácné kočkovité šelmy v Evropě.':
      'Mačka divá žije skryto v lesoch, je veľmi obozretná a patrí medzi vzácne mačkovité šelmy v Európe.',
    'Čeleď: kočkovití': 'Čeľaď: mačkovité',
    'Druh: kočka divoká': 'Druh: mačka divá',
    'V CHKO Bílé Karpaty je stabilní v okolí Vlárského průsmyku, PP Kaňúry, oblasti Vršatských Bradel.':
      'V CHKO Biele Karpaty sa stabilne vyskytuje v okolí Vlárskeho priesmyku, PP Kaňúry a v oblasti Vršatských bradiel.',
    'Mapa rozšíření druhu Felis silvestris dle záznamů v ND OP': 'Mapa rozšírenia druhu Felis silvestris podľa záznamov v ND OP',
    'Mapa rozšíření druhu Felis silvestris dle záznamů': 'Mapa rozšírenia druhu Felis silvestris podľa záznamov',

    // Card: Vydra říční
    'Vydra říční – Karta objevitele': 'Vydra riečna – Karta objaviteľa',
    'Ilustrace druhu Vydra říční': 'Ilustrácia druhu Vydra riečna',
    'Vydra říční je plachá vodní šelma, která žije u čistých řek a potoků a patří k symbolům chráněné přírody.':
      'Vydra riečna je plachá vodná šelma, ktorá žije pri čistých riekach a potokoch a patrí k symbolom chránenej prírody.',
    'Čeleď: lasicovití': 'Čeľaď: lasicovité',
    'Druh: vydra říční': 'Druh: vydra riečna',
    'V CHKO Bílé Karpaty je stálý, pravidelný a plošně rozšířený, obývá všechny významnější vodní toky.':
      'V CHKO Biele Karpaty sa vyskytuje stále, pravidelne a plošne, obýva všetky významnejšie vodné toky.',
    'Mapa rozšíření druhu Lutra lutra dle záznamů v ND OP': 'Mapa rozšírenia druhu Lutra lutra podľa záznamov v ND OP',
    'Mapa rozšíření druhu Lutra lutra dle záznamů': 'Mapa rozšírenia druhu Lutra lutra podľa záznamov',

    // Card: Vlha pestrá
    'Vlha pestrá – Karta objevitele': 'Včelárik zlatý – Karta objaviteľa',
    'Ilustrace druhu Vlha pestrá': 'Ilustrácia druhu Včelárik zlatý',
    'Vlha je výrazně zbarvený pták žijící v teplé otevřené krajině u vody. Hnízdí v norách ve stěnách a v ČR je chráněná.':
      'Včelárik zlatý je výrazne sfarbený vták, ktorý žije v teplej otvorenej krajine pri vode. Hniezdi v norách v stenách a v Česku je chránený.',
    'Hnízdí v koloniích': 'Hniezdi v kolóniách',
    'klade': 'znáša',
    'Tažný pták': 'Sťahovavý vták',
    'zimuje v Africe, na jaře se vrací k nám': 'zimuje v Afrike, na jar sa k nám vracia',
    'Čeleď: vlhovití': 'Čeľaď: včelárikovité',
    'Druh: vlha pestrá': 'Druh: včelárik zlatý',
    'Obývá nejteplejší oblasti CHKO Bílé Karpaty - Strážnicko, Blatnicko a Hornácko.':
      'Obýva najteplejšie oblasti CHKO Biele Karpaty – Strážnicko, Blatnicko a Hornácko.',
    'Mapa rozšíření druhu Merops apiaster dle záznamů v ND OP': 'Mapa rozšírenia druhu Merops apiaster podľa záznamov v ND OP',
    'Mapa rozšíření druhu Merops apiaster dle záznamů': 'Mapa rozšírenia druhu Merops apiaster podľa záznamov',

    // Card: Mlok skvrnitý
    'Mlok skvrnitý – Karta objevitele': 'Salamandra škvrnitá – Karta objaviteľa',
    'Ilustrace druhu Mlok skvrnitý': 'Ilustrácia druhu Salamandra škvrnitá',
    'Mlok skvrnitý je žlutočerný obojživelník žijící ve vlhkých listnatých lesích u čistých vodních toků. V ČR je chráněný.':
      'Salamandra škvrnitá je žltočierny obojživelník, ktorý žije vo vlhkých listnatých lesoch pri čistých vodných tokoch. V Česku je chránená.',
    'Čeleď: mlokovití': 'Čeľaď: salamandrovité',
    'Druh: mlok skvrnitý': 'Druh: salamandra škvrnitá',
    'V CHKO Bílé Karpaty v okolí Velké Javořiny, Vlárského průsmyku a Sidonie, okolí PR Vápenky.':
      'V CHKO Biele Karpaty v okolí Veľkej Javoriny, Vlárskeho priesmyku a Sidonie, v okolí PR Vápenky.',
    'Mapa rozšíření druhu Salamandra salamandra dle záznamů v ND OP': 'Mapa rozšírenia druhu Salamandra salamandra podľa záznamov v ND OP',
    'Mapa rozšíření druhu Salamandra salamandra dle záznamů': 'Mapa rozšírenia druhu Salamandra salamandra podľa záznamov',

    // Card: Modrásek bahenní
    'Modrásek bahenní – Karta objevitele': 'Modráčik bahniskový – Karta objaviteľa',
    'Ilustrace druhu Modrásek bahenní': 'Ilustrácia druhu Modráčik bahniskový',
    'Modrásek bahenní je vzácný chráněný motýl žijící na vlhkých loukách, kde roste krvavec toten.':
      'Modráčik bahniskový je vzácny chránený motýľ, ktorý žije na vlhkých lúkach, kde rastie krvavec lekársky.',
    'tmavě hnědá': 'tmavohnedá',
    'hnědo-modrá': 'hnedo-modrá',
    'Čeleď: modráskovití': 'Čeľaď: modráčikovité',
    'Druh: modrásek bahenní': 'Druh: modráčik bahniskový',
    'V CHKO Bílé Karpaty obývá extenzivně sečené vlhké louky - př. NPP Búrová, vlhké příkopy a lemy cest.':
      'V CHKO Biele Karpaty obýva extenzívne kosené vlhké lúky – napr. NPP Búrová, vlhké priekopy a okraje ciest.',
    'Mapa rozšíření druhu Phengaris nausithous dle záznamů v ND OP': 'Mapa rozšírenia druhu Phengaris nausithous podľa záznamov v ND OP',
    'Mapa rozšíření druhu Phengaris nausithous dle záznamů': 'Mapa rozšírenia druhu Phengaris nausithous podľa záznamov',

    // Card: Roháč obecný
    'Roháč obecný – Karta objevitele': 'Roháč veľký – Karta objaviteľa',
    'Ilustrace druhu Roháč obecný': 'Ilustrácia druhu Roháč veľký',
    'Roháč obecný je největší brouk Evropy žijící v listnatých lesích a v Česku patří mezi chráněné druhy.':
      'Roháč veľký je najväčší chrobák Európy, ktorý žije v listnatých lesoch, a v Česku patrí medzi chránené druhy.',
    'Čeleď: roháčovití': 'Čeľaď: roháčovité',
    'Druh: roháč obecný': 'Druh: roháč veľký',
    'V CHKO Bílé Karpaty obývá místa se starými duby a rozlehlými loukami - př. NPR Čertoryje.':
      'V CHKO Biele Karpaty obýva miesta so starými dubmi a rozľahlými lúkami – napr. NPR Čertoryje.',
    'Mapa rozšíření druhu Lucanus cervus dle záznamů v ND OP': 'Mapa rozšírenia druhu Lucanus cervus podľa záznamov v ND OP',
    'Mapa rozšíření druhu Lucanus cervus dle záznamů': 'Mapa rozšírenia druhu Lucanus cervus podľa záznamov',

    // Card: Tesařík alpský
    'Tesařík alpský – Karta objevitele': 'Fuzáč alpský – Karta objaviteľa',
    'Ilustrace druhu Tesařík alpský': 'Ilustrácia druhu Fuzáč alpský',
    'Tesařík alpský je vzácný chráněný brouk bukových lesů a u nás patří mezi mimořádně cenné druhy.':
      'Fuzáč alpský je vzácny chránený chrobák bukových lesov a u nás patrí medzi mimoriadne cenné druhy.',
    ', samec má 2x delší tykadla': ', samec má 2x dlhšie tykadlá',
    'Čeleď: tesaříkovití': 'Čeľaď: fuzáčovité',
    'Druh: tesařík alpský': 'Druh: fuzáč alpský',
    'V CHKO Bílé Karpaty obývá zapojené horské bučiny - EVL Vlárský průsmyk, PR Sidonie, NPR Javorina.':
      'V CHKO Biele Karpaty obýva zapojené horské bučiny – EVL Vlárský průsmyk, PR Sidonie, NPR Javorina.',
    'Mapa rozšíření druhu Rosalia alpina dle záznamů v ND OP': 'Mapa rozšírenia druhu Rosalia alpina podľa záznamov v ND OP',
    'Mapa rozšíření druhu Rosalia alpina dle záznamů': 'Mapa rozšírenia druhu Rosalia alpina podľa záznamov',

    // Card: Lilie zlatohlavá
    'Lilie zlatohlavá – Karta objevitele': 'Ľalia zlatohlavá – Karta objaviteľa',
    'Ilustrace druhu Lilie zlatohlavá': 'Ilustrácia druhu Ľalia zlatohlavá',
    'Lilie zlatohlavá je chráněná vytrvalá rostlina s nápadnými skvrnitými květy, která roste v teplejších světlých lesích.':
      'Ľalia zlatohlavá je chránená trváca rastlina s nápadnými škvrnitými kvetmi, ktorá rastie v teplejších svetlých lesoch.',
    'růžovofialový, skvrnitý, skloněný': 'ružovofialový, škvrnitý, sklonený',
    'Půda humózní, výživná, propustná, vápenitá': 'Pôda humózna, výživná, priepustná, vápenitá',
    'Čeleď: liliovité': 'Čeľaď: ľaliovité',
    'Druh: lilie zlatohlavá': 'Druh: ľalia zlatohlavá',
    'V CHKO Bílé Karpaty roste i na loukách - NPR Jazevčí, PR Dolnoněmčanské louky, okolí Velké Javořiny.':
      'V CHKO Biele Karpaty rastie aj na lúkach – NPR Jazevčí, PR Dolnoněmčanské louky, okolie Veľkej Javoriny.',
    'Mapa rozšíření druhu Lilium martagon dle záznamů v ND OP': 'Mapa rozšírenia druhu Lilium martagon podľa záznamov v ND OP',
    'Mapa rozšíření druhu Lilium martagon dle záznamů': 'Mapa rozšírenia druhu Lilium martagon podľa záznamov',

    // Card: Vstavač vojenský
    'Vstavač vojenský – Karta objevitele': 'Vstavač vojenský – Karta objaviteľa',
    'Ilustrace druhu Vstavač vojenský': 'Ilustrácia druhu Vstavač vojenský',
    'Vstavač vojenský je vzácná chráněná orchidej s růžovými květy, která roste na suchých vápnitých loukách.':
      'Vstavač vojenský je vzácna chránená orchidea s ružovými kvetmi, ktorá rastie na suchých vápnitých lúkach.',
    'růžová až purpurová': 'ružová až purpurová',
    'Půda nejlépe vápnitá, suché až mírně vlhká, propustná': 'Pôda najlepšie vápnitá, suchá až mierne vlhká, priepustná',
    'Čeleď: vstavačovité': 'Čeľaď: vstavačovité',
    'Roste roztroušeně po celém území CHKO Bílé Karpaty - NPR Jazevčí a Zahrady pod Hájem, PR Hutě.':
      'Rastie roztrúsene na celom území CHKO Biele Karpaty – NPR Jazevčí a Zahrady pod Hájem, PR Hutě.',
    'Mapa rozšíření druhu Orchis militaris dle záznamů v ND OP': 'Mapa rozšírenia druhu Orchis militaris podľa záznamov v ND OP',
    'Mapa rozšíření druhu Orchis militaris dle záznamů': 'Mapa rozšírenia druhu Orchis militaris podľa záznamov',

    // Pro školy / Pro obce
    'Pro školy': 'Pre školy',
    'Pro obce': 'Pre obce',
    'Pro školy – Bílé Karpaty': 'Pre školy – Biele Karpaty',
    'Pro obce – Bílé Karpaty': 'Pre obce – Biele Karpaty',
    'Materiály a programy pro výuku o přírodě Bílých Karpat: digitální balíčky, pracovní listy, exkurze a programy zdarma.': 'Materiály a programy na výučbu o prírode Bielych Karpát: digitálne balíčky, pracovné listy, exkurzie a programy zadarmo.',
    'Co projekt INNOMETHOD nabízí obcím: akce pro občany, pomoc s projekty v krajině a dotacemi, podklady a data o obci.': 'Čo projekt INNOMETHOD ponúka obciam: akcie pre občanov, pomoc s projektmi v krajine a dotáciami, podklady a dáta o obci.',
    '🎒 Pro školy': '🎒 Pre školy',
    'Bílé Karpaty pro školy': 'Biele Karpaty pre školy',
    'Materiály a programy, se kterými můžete učit o přírodě Bílých Karpat ve třídě i venku. Pro 1. i 2. stupeň ZŠ, česky i slovensky a zdarma.': 'Materiály a programy, s ktorými môžete učiť o prírode Bielych Karpát v triede aj vonku. Pre 1. aj 2. stupeň ZŠ, po česky aj po slovensky a zadarmo.',
    'Karpík vede skupinu dětí na výpravu': 'Karpík vedie skupinu detí na výpravu',
    'Části stránky': 'Časti stránky',
    'Digitální balíčky': 'Digitálne balíčky',
    'Pracovní listy': 'Pracovné listy',
    'Exkurze a programy': 'Exkurzie a programy',
    'Hotové aktivity do výuky: stačí je otevřít na tabuli, v tabletu nebo vytisknout.': 'Hotové aktivity do výučby: stačí ich otvoriť na tabuli, v tablete alebo vytlačiť.',
    'Expedice Bílé Karpaty': 'Expedícia Biele Karpaty',
    'Deset druhů na interaktivních kartách objevitele – od vlka po vstavač vojenský. Každá karta má audioprůvodce v češtině i slovenštině a výzvu pro žáky.': 'Desať druhov na interaktívnych kartách objaviteľa – od vlka po vstavač vojenský. Každá karta má audiosprievodcu v češtine aj slovenčine a výzvu pre žiakov.',
    'Karty k tisku (PDF, A3)': 'Karty na tlač (PDF, A3)',
    'Vlk': 'Vlk',
    'Kočka a vlha': 'Mačka a včelárik',
    'Mlok a vydra': 'Salamandra a vydra',
    'Modrásek a roháč': 'Modráčik a roháč',
    'Tesařík': 'Fúzač',
    'Lilie a vstavač': 'Ľalia a vstavač',
    'Otevřít karty': 'Otvoriť karty',
    'Návod pro učitele (PDF)': 'Návod pre učiteľov (PDF)',
    'Karpaty Dabble a Karpaty Pexeso: dvojice žáků hledají stejné obrázky rostlin, zvířat a krajiny. Hra trvá asi pět minut a hodí se na rozehřátí i na konec hodiny.': 'Karpaty Dabble a Karpaty Pexeso: dvojice žiakov hľadajú rovnaké obrázky rastlín, zvierat a krajiny. Hra trvá asi päť minút a hodí sa na rozohriatie aj na koniec hodiny.',
    'Otevřít hry': 'Otvoriť hry',
    'Dvanáct výzev o přírodě CHKO Bílé Karpaty. Žáci ho zvládnou sami v počítačové učebně nebo společně na tabuli.': 'Dvanásť výziev o prírode CHKO Biele Karpaty. Žiaci ho zvládnu sami v počítačovej učebni alebo spoločne na tabuli.',
    'Listy k vytištění pro práci v terénu i ve třídě. Postupně přibývají.': 'Listy na vytlačenie na prácu v teréne aj v triede. Postupne pribúdajú.',
    'Listy k trasám s Karpíkem': 'Listy k trasám s Karpíkom',
    'Ke každé trase Dobrodružství s Karpíkem je PDF s tím, co děti na cestě uvidí. Hodí se na přípravu výletu ve třídě.': 'Ku každej trase Dobrodružstvá s Karpíkom je PDF s tým, čo deti na ceste uvidia. Hodí sa na prípravu výletu v triede.',
    'Listy k trasám (PDF)': 'Listy k trasám (PDF)',
    'Připravujeme': 'Pripravujeme',
    'Město na vlnách': 'Mesto na vlnách',
    'Kvízy a poznávačky': 'Kvízy a poznávačky',
    'Otestujte, jak dobře znáte přírodu Bílých Karpat. Kvíz projde krajinu, rostliny i zvířata, poznávačka prověří vzácné druhy, které žijí za humny našich obcí. Obojí se hodí i na tabuli ve třídě.': 'Otestujte, ako dobre poznáte prírodu Bielych Karpát. Kvíz prejde krajinu, rastliny aj zvieratá, poznávačka preverí vzácne druhy, ktoré žijú za humnami našich obcí. Oboje sa hodí aj na tabuľu v triede.',
    '2 hry': '2 hry',
    '2–5 minut': '2 – 5 minút',
    'Poznávačka vzácných druhů': 'Poznávačka vzácnych druhov',
    'Střevíčník pantoflíček, vzácná orchidej': 'Črievičník papučkový, vzácna orchidea',
    'Deset motýlů, které potkáte na loukách a v zahradách Bílých Karpat.': 'Desať motýľov, ktoré stretnete na lúkach a v záhradách Bielych Karpát.',
    'Pexeso Běžní motýli – arch s kartičkami': 'Pexeso Bežné motýle – hárok s kartičkami',
    'Deset vzácných a chráněných motýlů bělokarpatských luk.': 'Desať vzácnych a chránených motýľov bielokarpatských lúk.',
    'Pexeso Vzácní motýli – arch s kartičkami': 'Pexeso Vzácne motýle – hárok s kartičkami',
    'Deset ovocných stromů a jejich plodů ze starých sadů.': 'Desať ovocných stromov a ich plodov zo starých sadov.',
    'Pexeso Ovocné stromy – arch s kartičkami': 'Pexeso Ovocné stromy – hárok s kartičkami',
    'Deset nepůvodních rostlin a živočichů, kteří v krajině vytlačují domácí druhy.': 'Desať nepôvodných rastlín a živočíchov, ktoré v krajine vytláčajú domáce druhy.',
    'Pexeso Invazní druhy – arch s kartičkami': 'Pexeso Invázne druhy – hárok s kartičkami',
    'Pexesa k vytisknutí': 'Pexesá na vytlačenie',
    'Hra „Otoč a najdi!“ na papíře: deset dvojic na jednom listu A4. Tiskněte ve skutečné velikosti (100 %), oboustranně s překlápěním po dlouhé hraně, a kartičky rozstříhejte podle čar.': 'Hra „Otoč a najdi!“ na papieri: desať dvojíc na jednom liste A4. Tlačte v skutočnej veľkosti (100 %), obojstranne s preklápaním po dlhej hrane, a kartičky rozstrihajte podľa čiar.',
    'Pexeso · A4 oboustranně': 'Pexeso · A4 obojstranne',
    'Zahrát online': 'Zahrať online',
    'Výr velký': 'Výr skalný',
    'Staň se objevitelem Bílých Karpat. Dvanáct výzev o přírodě CHKO Bílé Karpaty a na konci zjistíš, jak dobře ji znáš. Hodí se i na tabuli ve třídě.': 'Staň sa objaviteľom Bielych Karpát. Dvanásť výziev o prírode CHKO Biele Karpaty a na konci zistíš, ako dobre ju poznáš. Hodí sa aj na tabuľu v triede.',
    'časový limit u každé výzvy': 'časový limit pri každej výzve',
    'Vstavač vojenský, jedna z orchidejí Bílých Karpat': 'Vstavač vojenský, jedna z orchideí Bielych Karpát',
    'Fórum': 'Fórum',
    'Odborné fórum – Bílé Karpaty': 'Odborné fórum – Biele Karpaty',
    'Moderování fóra – Bílé Karpaty': 'Moderovanie fóra – Biele Karpaty',
    'Zeptejte se odborníků projektu INNOMETHOD na péči o louky, vodu, stromy nebo invazní druhy. Odpověď přijde e-mailem a zveřejní se na fóru.': 'Opýtajte sa odborníkov projektu INNOMETHOD na starostlivosť o lúky, vodu, stromy alebo invázne druhy. Odpoveď príde e-mailom a zverejní sa na fóre.',
    'Odborné fórum': 'Odborné fórum',
    'Zeptejte se odborníka na krajinu Bílých Karpat': 'Opýtajte sa odborníka na krajinu Bielych Karpát',
    'Louky, voda, stromy, invazní druhy nebo projekty obce: vyberte si odborníka z projektu INNOMETHOD a položte mu otázku. Odpoví e-mailem a jeho odpověď se objeví tady na fóru.': 'Lúky, voda, stromy, invázne druhy alebo projekty obce: vyberte si odborníka z projektu INNOMETHOD a položte mu otázku. Odpovie e-mailom a jeho odpoveď sa objaví tu na fóre.',
    'Fórum je pro starosty, zastupitele, obecní úřady, školy, spolky i obyvatele.': 'Fórum je pre starostov, poslancov, obecné úrady, školy, spolky aj obyvateľov.',
    'Položit otázku': 'Položiť otázku',
    'Projít odpovědi': 'Prejsť odpovede',
    'Jak to funguje': 'Ako to funguje',
    'Napíšete otázku a vyberete odborníka': 'Napíšete otázku a vyberiete odborníka',
    'Potvrdíte ji odkazem, který vám přijde e-mailem.': 'Potvrdíte ju odkazom, ktorý vám príde e-mailom.',
    'Moderátor ji zkontroluje': 'Moderátor ju skontroluje',
    'Pak ji pošleme vybranému odborníkovi do e-mailu a zveřejníme na fóru.': 'Potom ju pošleme vybranému odborníkovi do e-mailu a zverejníme na fóre.',
    'Odborník odpoví e-mailem': 'Odborník odpovie e-mailom',
    'Odpověď se sama objeví u otázky a vám přijde upozornění.': 'Odpoveď sa sama objaví pri otázke a vám príde upozornenie.',
    'Otázky a odpovědi': 'Otázky a odpovede',
    'Filtrovat podle tématu': 'Filtrovať podľa témy',
    'Vše': 'Všetko',
    'Načítám otázky…': 'Načítavam otázky…',
    'Načítám odborníky…': 'Načítavam odborníkov…',
    'Napište co nejkonkrétněji, kde a o co jde. Na fóru zveřejníme otázku, vaši funkci a obec, jméno a e-mail zůstanou skryté.': 'Napíšte čo najkonkrétnejšie, kde a o čo ide. Na fóre zverejníme otázku, vašu funkciu a obec, meno a e-mail zostanú skryté.',
    'Jméno a příjmení': 'Meno a priezvisko',
    'Funkce': 'Funkcia',
    'Vyberte…': 'Vyberte…',
    'Starosta / starostka': 'Starosta / starostka',
    'Místostarosta / místostarostka': 'Zástupca starostu / zástupkyňa starostu',
    'Primátor / primátorka': 'Primátor / primátorka',
    'Člen / členka zastupitelstva': 'Poslanec / poslankyňa zastupiteľstva',
    'Obecní nebo městský úřad': 'Obecný alebo mestský úrad',
    'Škola': 'Škola',
    'Spolek nebo ekocentrum': 'Spolok alebo ekocentrum',
    'Obyvatel / obyvatelka': 'Obyvateľ / obyvateľka',
    'Jiné': 'Iné',
    'Obec nebo organizace': 'Obec alebo organizácia',
    'E-mail': 'E-mail',
    'Pošleme na něj potvrzovací odkaz a později odpověď.': 'Pošleme naň potvrdzovací odkaz a neskôr odpoveď.',
    'Téma': 'Téma',
    'Komu je otázka určena': 'Komu je otázka určená',
    'Otázka': 'Otázka',
    'Souhlasím se zveřejněním otázky s mou funkcí a obcí a se zpracováním jména a e-mailu Sdružením měst a obcí Východní Moravy pro vyřízení otázky.': 'Súhlasím so zverejnením otázky s mojou funkciou a obcou a so spracovaním mena a e-mailu Združením miest a obcí Východnej Moravy na vybavenie otázky.',
    'Odeslat otázku': 'Odoslať otázku',
    'Kdo odpovídá': 'Kto odpovedá',
    'Pravidla fóra': 'Pravidlá fóra',
    'Každou otázku před odesláním odborníkovi zkontroluje moderátor.': 'Každú otázku pred odoslaním odborníkovi skontroluje moderátor.',
    'Přesná místa výskytu vzácných druhů neuvádějte, odborník je případně probere s vámi e-mailem.': 'Presné miesta výskytu vzácnych druhov neuvádzajte, odborník ich prípadne prebere s vami e-mailom.',
    'Fórum neslouží k hlášení přestupků. Ty patří správě CHKO nebo obci.': 'Fórum neslúži na hlásenie priestupkov. Tie patria správe CHKO alebo obci.',
    'Odpovědi jsou doporučení, ne závazné stanovisko orgánu ochrany přírody.': 'Odpovede sú odporúčania, nie záväzné stanovisko orgánu ochrany prírody.',
    'Psát můžete česky i slovensky.': 'Písať môžete po česky aj po slovensky.',
    'Z jedné e-mailové adresy lze poslat nejvýš tři otázky denně.': 'Z jednej e-mailovej adresy je možné poslať najviac tri otázky denne.',
    'Louky a jejich péče': 'Lúky a starostlivosť o ne',
    'Voda v krajině': 'Voda v krajine',
    'Stromy a lesy': 'Stromy a lesy',
    'Drony, data a mapy': 'Drony, dáta a mapy',
    'Projekty obcí': 'Projekty obcí',
    'Školy a výuka': 'Školy a výučba',
    'Seznam odborníků doplňujeme.': 'Zoznam odborníkov dopĺňame.',
    'Seznam odborníků doplňujeme': 'Zoznam odborníkov dopĺňame',
    'Vyberte odborníka…': 'Vyberte odborníka…',
    'Zatím tu nejsou žádné otázky. Buďte první a': 'Zatiaľ tu nie sú žiadne otázky. Buďte prvý a',
    'položte otázku': 'položte otázku',
    'Zodpovězeno': 'Zodpovedané',
    'Čeká na odpověď': 'Čaká na odpoveď',
    'Odpověděl odborník': 'Odpovedal odborník',
    'Fórum spouštíme. První otázky a odpovědi se tu objeví brzy.': 'Fórum spúšťame. Prvé otázky a odpovede sa tu objavia čoskoro.',
    'Odesílání otázek spustíme v nejbližších dnech.': 'Odosielanie otázok spustíme v najbližších dňoch.',
    'Otázky se nepodařilo načíst. Obnovte prosím stránku.': 'Otázky sa nepodarilo načítať. Obnovte prosím stránku.',
    'Seznam odborníků se nepodařilo načíst. Obnovte prosím stránku.': 'Zoznam odborníkov sa nepodarilo načítať. Obnovte prosím stránku.',
    'Odesílám…': 'Odosielam…',
    'Děkujeme, e-mail je potvrzený. Otázku teď zkontroluje moderátor a pošle ji odborníkovi.': 'Ďakujeme, e-mail je potvrdený. Otázku teraz skontroluje moderátor a pošle ju odborníkovi.',
    'Potvrzovací odkaz už neplatí. Pošlete prosím otázku znovu.': 'Potvrdzovací odkaz už neplatí. Pošlite prosím otázku znova.',
    'Moderování': 'Moderovanie',
    'Načítám…': 'Načítavam…',
    'Přehrát video: Reportáž z konference': 'Prehrať video: Reportáž z konferencie',
    'Biodiverzita a péče o krajinu': 'Biodiverzita a starostlivosť o krajinu',
    'Starostové a starostky, veřejná správa a odborná veřejnost': 'Starostovia a starostky, verejná správa a odborná verejnosť',
    'Odborná konference o tom, jak chránit přírodní rozmanitost, zlepšovat vodní režim a vracet do krajiny potřebné prvky. Vystoupili odborníci z Agentury ochrany přírody a krajiny ČR, Státního pozemkového úřadu, Domu přírody Bílých Karpat a další. Souběžně probíhal interaktivní workshop s ukázkami výstupů projektu INNOMETHOD.': 'Odborná konferencia o tom, ako chrániť prírodnú rozmanitosť, zlepšovať vodný režim a vracať do krajiny potrebné prvky. Vystúpili odborníci z Agentúry ochrany prírody a krajiny ČR, Štátneho pozemkového úradu, Domu prírody Bielych Karpát a ďalší. Súbežne prebiehal interaktívny workshop s ukážkami výstupov projektu INNOMETHOD.',
    'Reportáž z konference': 'Reportáž z konferencie',
    'Tým projektu před zámkem v Lednici': 'Tím projektu pred zámkom v Lednici',
    'Plný sál během konference': 'Plná sála počas konferencie',
    'Úvodní blok konference u předsednického stolu': 'Úvodný blok konferencie pri predsedníckom stole',
    'Přednášející u projekce s fotografií luční krajiny': 'Prednášajúci pri projekcii s fotografiou lúčnej krajiny',
    'Stánek workshopu s mapou Bílých Karpat a hlasovací nástěnkou': 'Stánok workshopu s mapou Bielych Karpát a hlasovacou nástenkou',
    'Posluchači sledují prezentaci o projektu': 'Poslucháči sledujú prezentáciu o projekte',
    'Přednáška k dotačním možnostem pro obce': 'Prednáška o dotačných možnostiach pre obce',
    'Diskuse u roll-upů projektu během workshopu': 'Diskusia pri roll-upoch projektu počas workshopu',
    'Pohled do sálu z boku během přednášky': 'Pohľad do sály z boku počas prednášky',
    'Letecký pohled na hotel Galant v Lednici': 'Letecký pohľad na hotel Galant v Lednici',
    'Hotel Galant, Lednice': 'Hotel Galant, Lednice',
    'Udržitelné obce a města: energie, klima a biodiverzita': 'Udržateľné obce a mestá: energia, klíma a biodiverzita',
    'Zástupci obcí, odborníci a partneři projektu': 'Zástupcovia obcí, odborníci a partneri projektu',
    'Konference o tom, jak mohou obce a města šetřit energií, připravit se na změny klimatu a chránit přírodu ve svém okolí. Její součástí byl workshop „Pomáháme biodiverzitě Bílých Karpat“ a praktické ukázky „Mobilní učebna v akci“ z projektu, který je také financován z programu Interreg.': 'Konferencia o tom, ako môžu obce a mestá šetriť energiou, pripraviť sa na zmeny klímy a chrániť prírodu vo svojom okolí. Jej súčasťou bol workshop „Pomáháme biodiverzitě Bílých Karpat“ a praktické ukážky „Mobilní učebna v akci“ z projektu, ktorý je tiež financovaný z programu Interreg.',
    'Ukázka dronu před účastníky workshopu o biodiverzitě': 'Ukážka dronu pred účastníkmi workshopu o biodiverzite',
    'Přehrát video: Reportáž RTVJ z konference': 'Prehrať video: Reportáž RTVJ z konferencie',
    'Společná fotografie účastníků konference u větrného mlýna': 'Spoločná fotografia účastníkov konferencie pri veternom mlyne',
    'Přednáška v altánu s prezentací na obrazovce': 'Prednáška v altánku s prezentáciou na obrazovke',
    'Ukázka dronu před účastníky workshopu': 'Ukážka dronu pred účastníkmi workshopu',
    'Účastníci workshopu u stolu zkoušejí práci s tablety': 'Účastníci workshopu pri stole skúšajú prácu s tabletmi',
    'Diskuse u stolu během workshopu pod pergolou': 'Diskusia pri stole počas workshopu pod pergolou',
    'Prezentace projektu ve sklepení Bukovanského mlýna': 'Prezentácia projektu v pivnici Bukovanského mlyna',
    'Fotografie': 'Fotografie',
    'Předchozí fotka': 'Predchádzajúca fotka',
    'Další fotka': 'Ďalšia fotka',
    'Zavřít': 'Zavrieť',
    'Děti na trávě luští úkol s tabletem a pracovním listem': 'Deti na tráve lúštia úlohu s tabletom a pracovným listom',
    'Dvě dívky na louce ukazují, co vyrobily a vyluštily': 'Dve dievčatá na lúke ukazujú, čo vyrobili a vylúštili',
    'Děti s diplomy Expert po splnění Expedice Karpaty': 'Deti s diplomami Expert po splnení Expedície Karpaty',
    'Skupina dětí s lektory u stanoviště na okraji lesa': 'Skupina detí s lektormi pri stanovišti na okraji lesa',
    'Děti s tabletem u figuríny roháče obecného s QR kódem': 'Deti s tabletom pri figuríne roháča obyčajného s QR kódom',
    'Louka nad obcí s figurínami zvířat a stany projektu': 'Lúka nad obcou s figurínami zvierat a stanmi projektu',
    'Obrazovka s leteckým snímkem v dřevěném altánu s výhledem do krajiny': 'Obrazovka s leteckou snímkou v drevenom altánku s výhľadom do krajiny',
    'Děti zezadu u stánku s maskotem Karpíkem': 'Deti zozadu pri stánku s maskotom Karpíkom',
    'Rodiče sledují promítání záběrů z dronu v altánu': 'Rodičia sledujú premietanie záberov z dronu v altánku',
    'Plný altán při ukázce dronu, pohled od vchodu': 'Plný altánok pri ukážke dronu, pohľad od vchodu',
    'Ruce drží ovladač dronu s živým obrazem z kamery': 'Ruky držia ovládač dronu so živým obrazom z kamery',
    'Lektoři u obrazovky s ukázkou dronu, děti z tábora kolem': 'Lektori pri obrazovke s ukážkou dronu, deti z tábora okolo',
    'Lektor vysvětluje dětem ovládání dronu u venkovní obrazovky': 'Lektor vysvetľuje deťom ovládanie dronu pri vonkajšej obrazovke',
    'Děti zezadu u velké figuríny kočky divoké z Expedice Karpaty': 'Deti zozadu pri veľkej figuríne mačky divej z Expedície Karpaty',
    'Dva lektoři před stanem projektu na louce': 'Dvaja lektori pred stanom projektu na lúke',
    'Děti s lektorkou na dece v trávě nad pracovními listy': 'Deti s lektorkou na deke v tráve nad pracovnými listami',
    'Chlapec zezadu vyplňuje úkol na tabletu na dece': 'Chlapec zozadu vypĺňa úlohu na tablete na deke',
    'Děti u stolu pracují s tablety, pohled zezadu': 'Deti pri stole pracujú s tabletmi, pohľad zozadu',
    'Stan projektu s roll-upem a stolkem pro děti': 'Stan projektu s roll-upom a stolíkom pre deti',
    'Reportáž RTVJ z konference': 'Reportáž RTVJ z konferencie',
    'Mezinárodní konference v Lednici': 'Medzinárodná konferencia v Lednici',
    'Obce, odborníci a partneři projektu z Česka a Slovenska': 'Obce, odborníci a partneri projektu z Česka a Slovenska',
    'Setkání o biodiverzitě a péči o krajinu. Představili jsme výstupy projektu, interaktivní mapu a pracovní verzi Strategie a v pracovních skupinách hledali témata, která obce chtějí řešit společně.': 'Stretnutie o biodiverzite a starostlivosti o krajinu. Predstavili sme výstupy projektu, interaktívnu mapu a pracovnú verziu Stratégie a v pracovných skupinách sme hľadali témy, ktoré chcú obce riešiť spoločne.',
    'Účastníci konference před zámkem v Lednici': 'Účastníci konferencie pred zámkom v Lednici',
    'Plný sál během úvodních přednášek konference': 'Plná sála počas úvodných prednášok konferencie',
    'Pohled ze zadní části sálu na projekci a posluchače': 'Pohľad zo zadnej časti sály na projekciu a poslucháčov',
    'Pracovní skupina u stolů s tablety a mapou': 'Pracovná skupina pri stoloch s tabletmi a mapou',
    'Nástěnka „Bílé Karpaty – krajina plná hodnot“ s hlasováním účastníků': 'Nástenka „Bílé Karpaty – krajina plná hodnot“ s hlasovaním účastníkov',
    'Mapa Bílých Karpat s fotografiemi lokalit na stole': 'Mapa Bielych Karpát s fotografiami lokalít na stole',
    'OBJEV-IT Šardice': 'OBJEV-IT Šardice',
    'Žáci základních škol': 'Žiaci základných škôl',
    'Program jen pro školy. Ve stanu se žáci dozvěděli, jak drony pomáhají při sledování krajiny, a vyzkoušeli si interaktivní stanoviště o rostlinách a živočiších Bílých Karpat.': 'Program len pre školy. V stane sa žiaci dozvedeli, ako drony pomáhajú pri sledovaní krajiny, a vyskúšali si interaktívne stanovištia o rastlinách a živočíchoch Bielych Karpát.',
    'Stany s výstavou projektu na trávníku u školy': 'Stany s výstavou projektu na trávniku pri škole',
    'Lektor ovládá dron, na obrazovce vedle něj běží záznam z kamery': 'Lektor ovláda dron, na obrazovke vedľa neho beží záznam z kamery',
    'Žáci sedí ve stanu a sledují ukázku dronu na obrazovce': 'Žiaci sedia v stane a sledujú ukážku dronu na obrazovke',
    'Řada žáků na lavicích při přednášce o dronech, pohled zezadu': 'Rad žiakov na laviciach pri prednáške o dronoch, pohľad zozadu',
    'OBJEV-IT Dešná': 'OBJEV-IT Dešná',
    'Děti a jejich rodiče': 'Deti a ich rodičia',
    'Interaktivní stanoviště s vzdělávacími pomůckami o rostlinách a živočiších a ukázka dronu při monitorování přírody.': 'Interaktívne stanovištia so vzdelávacími pomôckami o rastlinách a živočíchoch a ukážka dronu pri monitorovaní prírody.',
    'OBJEV-IT s táborem Domino': 'OBJEV-IT s táborom Domino',
    'Děti z příměstského tábora Domino': 'Deti z prímestského tábora Domino',
    'Drony a jejich využití v ochraně přírody, aplikace iNaturalist a komunitní mapování „Staň se lovcem biodiverzity“, Expedice Karpaty a kvíz Poznej Bílé Karpaty.': 'Drony a ich využitie v ochrane prírody, aplikácia iNaturalist a komunitné mapovanie „Staň se lovcem biodiverzity“, Expedícia Karpaty a kvíz Spoznaj Biele Karpaty.',
    'OBJEV-IT Košíky': 'OBJEV-IT Košíky',
    'Široká veřejnost': 'Široká verejnosť',
    'Mapování rostlin a živočichů v aplikaci iNaturalist, Expedice Karpaty, kvíz a ukázka dronů včetně simulátoru, na kterém si ovládání vyzkoušel každý.': 'Mapovanie rastlín a živočíchov v aplikácii iNaturalist, Expedícia Karpaty, kvíz a ukážka dronov vrátane simulátora, na ktorom si ovládanie vyskúšal každý.',
    'OBJEV-IT Nedachlebice': 'OBJEV-IT Nedachlebice',
    'Veřejnost, rodiny s dětmi': 'Verejnosť, rodiny s deťmi',
    'Mapování v iNaturalistu, kvíz Poznej Bílé Karpaty a Expedice Karpaty s QR kódy. Pro dospělé krátká přednáška o dronech a simulátor letu.': 'Mapovanie v iNaturaliste, kvíz Spoznaj Biele Karpaty a Expedícia Karpaty s QR kódmi. Pre dospelých krátka prednáška o dronoch a simulátor letu.',
    'Celkový pohled na akci u fotbalového hřiště se stany a stánky': 'Celkový pohľad na akciu pri futbalovom ihrisku so stanmi a stánkami',
    'Stan projektu s roll-upem „Inovace pro krajinu“': 'Stan projektu s roll-upom „Inovace pro krajinu“',
    'Velké figuríny zvířat z Expedice Karpaty rozmístěné na trávě': 'Veľké figuríny zvierat z Expedície Karpaty rozmiestnené na tráve',
    'Obrazovka se simulátorem dronu v dřevěném altánu': 'Obrazovka so simulátorom dronu v drevenom altánku',
    'Pilot dronu vysvětluje ovládání u obrazovky se záznamem z letu': 'Pilot dronu vysvetľuje ovládanie pri obrazovke so záznamom z letu',
    'Návštěvníci u stolu ve stanu na okraji hřiště': 'Návštevníci pri stole v stane na okraji ihriska',
    'OBJEV-IT Komárov': 'OBJEV-IT Komárov',
    'Děti z obce a okolních obcí': 'Deti z obce a okolitých obcí',
    'Program v lese a na louce: mapování druhů v iNaturalistu, Expedice Karpaty a povídání místního včelaře o životě včel.': 'Program v lese a na lúke: mapovanie druhov v iNaturaliste, Expedícia Karpaty a rozprávanie miestneho včelára o živote včiel.',
    'OBJEV-IT s táborem Bennon Camp': 'OBJEV-IT s táborom Bennon Camp',
    'Děti z příměstského tábora Bennon Camp': 'Deti z prímestského tábora Bennon Camp',
    'Pilotní akce. Ukázky práce s dronem, kvíz Poznej Bílé Karpaty a Expedice Karpaty s velkými kartami druhů, které po naskenování QR kódu ožijí v telefonu.': 'Pilotná akcia. Ukážky práce s dronom, kvíz Spoznaj Biele Karpaty a Expedícia Karpaty s veľkými kartami druhov, ktoré po naskenovaní QR kódu ožijú v telefóne.',
    'Dron nad hřištěm na pozadí modré oblohy': 'Dron nad ihriskom na pozadí modrej oblohy',
    'Skupina dětí v oranžových tričkách sleduje let dronu z dálky': 'Skupina detí v oranžových tričkách sleduje let dronu z diaľky',
    'Děti sedí na dekách a pracují s kartami Expedice Karpaty': 'Deti sedia na dekách a pracujú s kartami Expedície Karpaty',
    'Dítě v klobouku hledá na trávě podle pracovního listu': 'Dieťa v klobúku hľadá na tráve podľa pracovného listu',
    'Workshop: drony a Mobilní učebna': 'Workshop: drony a Mobilná učebňa',
    'Zástupci obcí a partneři projektu': 'Zástupcovia obcí a partneri projektu',
    'Konference s workshopem o využití dronů při sledování krajiny a představení Mobilní učebny, kterou mohou obce pozvat na své akce.': 'Konferencia s workshopom o využití dronov pri sledovaní krajiny a predstavenie Mobilnej učebne, ktorú môžu obce pozvať na svoje akcie.',
    'Místo': 'Miesto',
    'Pro koho': 'Pre koho',
    'Konference': 'Konferencia',
    'Workshop': 'Workshop',
    'Lednice': 'Lednice',
    'Šardice': 'Šardice',
    'Dešná u Zlína, hřiště': 'Dešná u Zlína, ihrisko',
    'Zlín': 'Zlín',
    'Košíky': 'Košíky',
    'Nedachlebice, fotbalové hřiště': 'Nedachlebice, futbalové ihrisko',
    'Komárov': 'Komárov',
    'Zlín, hřiště Letná': 'Zlín, ihrisko Letná',
    'Bukovanský mlýn': 'Bukovanský mlýn',
    'akcí OBJEV-IT v obcích a na táborech': 'akcií OBJEV-IT v obciach a na táboroch',
    'léto 2026': 'leto 2026',
    'účastí na společných akcích': 'účastí na spoločných akciách',
    'k 30. 6. 2026, cíl projektu 260': 'k 30. 6. 2026, cieľ projektu 260',
    'turistických tras v mapové prohlížečce': 'turistických trás v mapovom prehliadači',
    'stav k 30. 9. 2026': 'stav k 30. 9. 2026',
    'dronových videí z Bílých Karpat': 'dronových videí z Bielych Karpát',
    'na YouTube a v mapě': 'na YouTube a v mape',
    'Projekt v číslech': 'Projekt v číslach',
    'Údaje z monitorovací zprávy projektu za období červenec–září 2026.': 'Údaje z monitorovacej správy projektu za obdobie júl – september 2026.',
    'Akce – Bílé Karpaty': 'Akcie – Biele Karpaty',
    'Akce projektu INNOMETHOD: konference, workshopy a akce OBJEV-IT pro obce, tábory a školy v Bílých Karpatech. Data, místa a fotografie.': 'Akcie projektu INNOMETHOD: konferencie, workshopy a akcie OBJEV-IT pre obce, tábory a školy v Bielych Karpatoch. Dátumy, miesta a fotografie.',
    'Akce': 'Akcie',
    'Kde jsme byli': 'Kde sme boli',
    'Konference, workshopy a akce OBJEV-IT, se kterými jsme přijeli do obcí, na tábory a do škol. U každé akce najdete datum, místo, pro koho byla a fotografie.': 'Konferencie, workshopy a akcie OBJEV-IT, s ktorými sme prišli do obcí, na tábory a do škôl. Pri každej akcii nájdete dátum, miesto, pre koho bola a fotografie.',
    'Přehled akcí': 'Prehľad akcií',
    'Zatím 9 akcí': 'Zatiaľ 9 akcií',
    ', z toho 7 akcí OBJEV-IT pro obce, tábory a školy. Počty účastníků jednotlivých akcí doplňujeme.': ', z toho 7 akcií OBJEV-IT pre obce, tábory a školy. Počty účastníkov jednotlivých akcií dopĺňame.',
    'Fotky a krátká videa z akcí průběžně přidáváme na': 'Fotky a krátke videá z akcií priebežne pridávame na',
    'Chcete akci OBJEV-IT i u vás?': 'Chcete akciu OBJEV-IT aj u vás?',
    'Přivezeme stanoviště o přírodě, kvíz a ukázku dronů. Pro obce, školy i tábory zdarma.': 'Privezieme stanovištia o prírode, kvíz a ukážku dronov. Pre obce, školy aj tábory zadarmo.',
    'Nabídka pro obce': 'Ponuka pre obce',
    'Krajina pod Královcem': 'Krajina pod Královcom',
    'PP Dobšena': 'PP Dobšena',
    'Přehrát video: PP Dobšena': 'Prehrať video: PP Dobšena',
    'Kde voda utváří krajinu': 'Kde voda utvára krajinu',
    'Bílé potoky': 'Bílé potoky',
    'Přehrát video: Bílé potoky': 'Prehrať video: Bílé potoky',
    'Vyhlídka Bílých Karpat': 'Vyhliadka Bielych Karpát',
    'Rozhledna Královec': 'Rozhledna Královec',
    'Přehrát video: Rozhledna Královec': 'Prehrať video: Rozhledna Královec',
    'Krajina, která stojí za zastavení': 'Krajina, ktorá stojí za zastavenie',
    'Ploščiny': 'Ploščiny',
    'Přehrát video: Ploščiny': 'Prehrať video: Ploščiny',
    'Hranice, výhledy a divoká příroda': 'Hranica, výhľady a divoká príroda',
    'Lopenické sedlo': 'Lopenické sedlo',
    'Přehrát video: Lopenické sedlo': 'Prehrať video: Lopenické sedlo',
    'PP Nové louky, kde se louky stávají rájem': 'PP Nové louky, kde sa lúky stávajú rajom',
    'Strání': 'Strání',
    'Přehrát video: Strání': 'Prehrať video: Strání',
    'Krajina plná luk, sadů a vinic': 'Krajina plná lúk, sadov a viníc',
    'Starý Hrozenkov': 'Starý Hrozenkov',
    'Přehrát video: Starý Hrozenkov': 'Prehrať video: Starý Hrozenkov',
    'PP Pod Žítkovským vrchem v kraji bohyní': 'PP Pod Žítkovským vrchom v kraji bohyní',
    'Přehrát video: Žítková': 'Prehrať video: Žítková',
    'Obec zasazená do vlnité krajiny Karpat': 'Obec zasadená do vlnitej krajiny Karpát',
    'Komňa': 'Komňa',
    'Přehrát video: Komňa': 'Prehrať video: Komňa',
    'Příroda, která si vzala zpět starý lom': 'Príroda, ktorá si vzala späť starý lom',
    'PP Lom Rasová': 'PP Lom Rasová',
    'Přehrát video: PP Lom Rasová': 'Prehrať video: PP Lom Rasová',
    'Brána do divokých Bílých Karpat': 'Brána do divokých Bielych Karpát',
    'Bojkovice': 'Bojkovice',
    'Přehrát video: Bojkovice': 'Prehrať video: Bojkovice',
    'Klidná tvář Bílých Karpat': 'Pokojná tvár Bielych Karpát',
    'Údolí od Vyškovce': 'Údolí od Vyškovce',
    'Přehrát video: Údolí od Vyškovce': 'Prehrať video: Údolí od Vyškovce',
    'Vesnice pod hřebeny Bílých Karpat': 'Dedina pod hrebeňmi Bielych Karpát',
    'Vyškovec': 'Vyškovec',
    'Přehrát video: Vyškovec': 'Prehrať video: Vyškovec',
    'Květnatá zahrada Bílých Karpat': 'Kvetnatá záhrada Bielych Karpát',
    'Dolnoněmčanské louky': 'Dolnoněmčanské louky',
    'Přehrát video: Dolnoněmčanské louky': 'Prehrať video: Dolnoněmčanské louky',
    'Průlet z Královce na Ploščiny po zelené turistické značce.': 'Prelet z Královca na Ploščiny po zelenej turistickej značke.',
    'Z Královce na Ploščiny': 'Z Královce na Ploščiny',
    'Přehrát video: Z Královce na Ploščiny': 'Prehrať video: Z Královce na Ploščiny',
    'Videa': 'Videá',
    'Bílé Karpaty z dronu: 15 krátkých průletů nad loukami, obcemi a chráněnými územími. Video se spustí až po kliknutí, přehrává se z YouTube.': 'Biele Karpaty z dronu: 15 krátkych preletov nad lúkami, obcami a chránenými územiami. Video sa spustí až po kliknutí, prehráva sa z YouTube.',
    'Všechna videa najdete i v': 'Všetky videá nájdete aj v',
    'mapovém portálu': 'mapovom portáli',
    'přímo u lokalit. Záznamy z konferencí a krátká videa z akcí doplníme.': 'priamo pri lokalitách. Záznamy z konferencií a krátke videá z akcií doplníme.',
    'Řízení projektu': 'Riadenie projektu',
    'Strategie a spolupráce s obcemi': 'Stratégia a spolupráca s obcami',
    'Akce OBJEV-IT, web a vzdělávací materiály': 'Akcie OBJEV-IT, web a vzdelávacie materiály',
    'Dronové snímkování': 'Dronové snímkovanie',
    'O projektu': 'O projekte',
    'INNOMETHOD – Inovativní metody a technologie v oblasti přeshraniční ochrany a zachování biodiverzity': 'INNOMETHOD – Inovatívne metódy a technológie v oblasti cezhraničnej ochrany a zachovania biodiverzity',
    'Kód projektu': 'Kód projektu',
    'Program': 'Program',
    'Území': 'Územie',
    'Bílé Karpaty na české i slovenské straně': 'Biele Karpaty na českej aj slovenskej strane',
    'Cíle projektu': 'Ciele projektu',
    'Projekt propojuje odborníky z ekologie, přírodních věd a technologií s veřejností, aby se zlepšila ochrana biodiverzity Bílých Karpat a lidé o ní víc věděli. Moderní technologie, jako jsou drony, senzory a digitální mapy, pomáhají sledovat druhy a změny v krajině a omezit zásahy do přírody. Výsledky převádíme do praktických nástrojů pro školy, obce i veřejnost: vzdělávací materiály, interaktivní mapu a společnou strategii ochrany přírody pro obě strany hranice.': 'Projekt prepája odborníkov z ekológie, prírodných vied a technológií s verejnosťou, aby sa zlepšila ochrana biodiverzity Bielych Karpát a ľudia o nej vedeli viac. Moderné technológie, ako sú drony, senzory a digitálne mapy, pomáhajú sledovať druhy a zmeny v krajine a obmedziť zásahy do prírody. Výsledky prevádzame do praktických nástrojov pre školy, obce aj verejnosť: vzdelávacie materiály, interaktívnu mapu a spoločnú stratégiu ochrany prírody pre obe strany hranice.',
    'Partneři projektu': 'Partneri projektu',
    'Vedoucí partner · karpaty.bio': 'Vedúci partner · karpaty.bio',
    'Projektový partner · smovm.cz': 'Projektový partner · smovm.cz',
    'Spolupracujeme s Domem přírody Bílých Karpat.': 'Spolupracujeme s Domom prírody Bielych Karpát.',
    'Kontakty': 'Kontakty',
    'Interreg Slovensko – Česko, spolufinancováno Evropskou unií': 'Interreg Slovensko – Česko, spolufinancované Európskou úniou',
    'Projekt je spolufinancován Evropskou unií z programu Interreg Slovensko – Česko.': 'Projekt je spolufinancovaný Európskou úniou z programu Interreg Slovensko – Česko.',
    'karpaty.bio': 'karpaty.bio',
    'Město na vlnách – terénní program ve Veselí nad Moravou': 'Mesto na vlnách – terénny program vo Veselí nad Moravou',
    'Město na vlnách: terénní program pro 2. stupeň ZŠ a nižší ročníky SŠ ve Veselí nad Moravou. Šest stanovišť o řece Moravě, pracovní a badatelské listy ke stažení zdarma.': 'Mesto na vlnách: terénny program pre 2. stupeň ZŠ a nižšie ročníky SŠ vo Veselí nad Moravou. Šesť stanovíšť o rieke Morave, pracovné a bádateľské listy na stiahnutie zadarmo.',
    'Terénní program pro 2. stupeň ZŠ a nižší ročníky SŠ': 'Terénny program pre 2. stupeň ZŠ a nižšie ročníky SŠ',
    'Veselí nad Moravou · Šest stanovišť u řeky Moravy': 'Veselí nad Moravou · Šesť stanovíšť pri rieke Morave',
    'Objevte souvislosti mezi řekou, krajinou a člověkem.': 'Objavte súvislosti medzi riekou, krajinou a človekom.',
    'Čekají vás jezy, mlýny, elektrárna i Baťův kanál. Soubor edukačních materiálů Město na vlnách přibližuje, jak řeka ovlivňovala vznik a vývoj města, jak lidé v průběhu staletí využívali její vodu a jakou roli hraje v životě města dnes. Děti se vydají do terénu, budou pozorovat, zkoumat a pracovat s historickými mapami.': 'Čakajú vás jazy, mlyny, elektráreň aj Baťov kanál. Súbor edukačných materiálov Mesto na vlnách približuje, ako rieka ovplyvňovala vznik a vývoj mesta, ako ľudia v priebehu storočí využívali jej vodu a akú úlohu zohráva v živote mesta dnes. Deti sa vydajú do terénu, budú pozorovať, skúmať a pracovať s historickými mapami.',
    'Obálka materiálů Město na vlnách': 'Obálka materiálov Mesto na vlnách',
    'Pro žáky 2. stupně ZŠ a nižších ročníků SŠ.': 'Pre žiakov 2. stupňa ZŠ a nižších ročníkov SŠ.',
    'Místo: Veselí nad Moravou, začátek v ulici Zbrodek.': 'Miesto: Veselí nad Moravou, začiatok v ulici Zbrodek.',
    'Délka programu přibližně 3 hodiny.': 'Dĺžka programu približne 3 hodiny.',
    'Šest stanovišť, práce v badatelských týmech.': 'Šesť stanovíšť, práca v bádateľských tímoch.',
    'Trasa začíná v ulici Zbrodek s výhledem na ostrovní část města. Odtud se účastníci vydávají po jednotlivých zastaveních až k mostu přes Moravu.': 'Trasa začína v ulici Zbrodek s výhľadom na ostrovnú časť mesta. Odtiaľ sa účastníci vydávajú po jednotlivých zastaveniach až k mostu cez Moravu.',
    'Na každém stanovišti žáky čeká krátké seznámení s místem, práce s materiály, samostatné pozorování a společné shrnutí.': 'Na každom stanovišti žiakov čaká krátke zoznámenie s miestom, práca s materiálmi, samostatné pozorovanie a spoločné zhrnutie.',
    'Dvě možnosti, jak trasu projít': 'Dve možnosti, ako trasu prejsť',
    'Varianta A': 'Variant A',
    'Edukační program s lektorem': 'Edukačný program s lektorom',
    'Po objednání se s vámi domluvíme na konkrétním termínu a organizačních podrobnostech. Vytištěné materiály pro třídu zajistíme.': 'Po objednaní sa s vami dohodneme na konkrétnom termíne a organizačných podrobnostiach. Vytlačené materiály pre triedu zabezpečíme.',
    'Objednat program': 'Objednať program',
    'Varianta B · připravujeme': 'Variant B · pripravujeme',
    'Samostatná stezka pro veřejnost': 'Samostatný chodník pre verejnosť',
    'Do konce roku 2026 bude program dostupný také jako samostatná stezka ke stažení s QR kódy. Rodiny i další zájemci si trasu projdou vlastním tempem, bez doprovodu lektora.': 'Do konca roka 2026 bude program dostupný aj ako samostatný chodník na stiahnutie s QR kódmi. Rodiny aj ďalší záujemcovia si trasu prejdú vlastným tempom, bez sprievodu lektora.',
    'Trasu pak najdete i online v mapovém portálu projektu, podobně jako Dobrodružství s Karpíkem.': 'Trasu potom nájdete aj online v mapovom portáli projektu, podobne ako Dobrodružstvá s Karpíkom.',
    'Šest zastavení na trase': 'Šesť zastavení na trase',
    'Jez': 'Jaz',
    'Ostrov': 'Ostrov',
    'Elektrárna': 'Elektráreň',
    'Zámek': 'Zámok',
    'Park': 'Park',
    'Most': 'Most',
    'Přirozený a regulovaný tok řeky, meandry, mrtvá ramena a funkce jezu.': 'Prirodzený a regulovaný tok rieky, meandre, mŕtve ramená a funkcia jazu.',
    'Říční ostrovy, vznik města, historické hradby a městský vodní cyklus.': 'Riečne ostrovy, vznik mesta, historické hradby a mestský vodný cyklus.',
    'Využití vodní energie a fungování vodních staveb.': 'Využitie vodnej energie a fungovanie vodných stavieb.',
    'Proměny hradu v zámek a vývoj zámeckého areálu.': 'Premeny hradu na zámok a vývoj zámockého areálu.',
    'Zadržování vody, rozmanitost prostředí a význam starých stromů.': 'Zadržiavanie vody, rozmanitosť prostredia a význam starých stromov.',
    'Historické způsoby překonávání řeky a proměny vztahu města k vodě.': 'Historické spôsoby prekonávania rieky a premeny vzťahu mesta k vode.',
    'Jak probíhá program s lektorem?': 'Ako prebieha program s lektorom?',
    'Badatelské týmy a materiály': 'Bádateľské tímy a materiály',
    'Třída se rozdělí do badatelských týmů, ideálně po třech a více žácích. Každý tým postupně navštíví všech šest stanovišť, přesuny probíhají společně.': 'Trieda sa rozdelí do bádateľských tímov, ideálne po troch a viac žiakoch. Každý tím postupne navštívi všetkých šesť stanovíšť, presuny prebiehajú spoločne.',
    'Pracovní list doplňuje výklad, obsahuje otázky, mapy, schémata a úkoly k probíranému tématu.': 'Pracovný list dopĺňa výklad, obsahuje otázky, mapy, schémy a úlohy k preberanej téme.',
    'Badatelský list vede žáky k samostatnému pozorování, formulování předpokladů, hledání důkazů a vyvozování závěrů.': 'Bádateľský list vedie žiakov k samostatnému pozorovaniu, formulovaniu predpokladov, hľadaniu dôkazov a vyvodzovaniu záverov.',
    'Role v týmu': 'Roly v tíme',
    'Vedoucí výpravy koordinuje skupinu, hlídá čas a pracuje s mapou (případně jako samostatná role kartografa).': 'Vedúci výpravy koordinuje skupinu, stráži čas a pracuje s mapou (prípadne ako samostatná rola kartografa).',
    'Badatel zapisuje předpoklady a výsledky pozorování.': 'Bádateľ zapisuje predpoklady a výsledky pozorovania.',
    'Zapisovatel zaznamenává informace do pracovního listu.': 'Zapisovateľ zaznamenáva informácie do pracovného listu.',
    'U větších skupin lze přidat také fotografa nebo sběrače informací.': 'Pri väčších skupinách možno pridať aj fotografa alebo zberača informácií.',
    'Organizace a bezpečnost školní skupiny': 'Organizácia a bezpečnosť školskej skupiny',
    'Žáci se pohybují ve skupinách pod dohledem lektora a pedagogického doprovodu. Pedagogický doprovod zůstává po celou dobu programu a je odpovědný za dohled nad žáky.': 'Žiaci sa pohybujú v skupinách pod dohľadom lektora a pedagogického sprievodu. Pedagogický sprievod zostáva počas celého programu a zodpovedá za dohľad nad žiakmi.',
    'Časy jednotlivých zastavení jsou orientační a mohou se přizpůsobit věku a tempu skupiny.': 'Časy jednotlivých zastavení sú orientačné a môžu sa prispôsobiť veku a tempu skupiny.',
    'Co si vzít s sebou': 'Čo si vziať so sebou',
    'Pohodlné outdoorové oblečení podle aktuálního počasí, pevnou uzavřenou obuv a dostatek pití.': 'Pohodlné outdoorové oblečenie podľa aktuálneho počasia, pevnú uzavretú obuv a dostatok pitia.',
    'Psací potřeby, podložku na psaní a vytištěné materiály. Pro skupiny s lektorem je zajistíme v rámci programu.': 'Písacie potreby, podložku na písanie a vytlačené materiály. Pre skupiny s lektorom ich zabezpečíme v rámci programu.',
    'Přejeme vám příjemné objevování Veselí nad Moravou a řeky Moravy!': 'Prajeme vám príjemné objavovanie Veselí nad Moravou a rieky Moravy!',
    '2. stupeň ZŠ · SŠ': '2. stupeň ZŠ · SŠ',
    'Terénní program ve Veselí nad Moravou. Šest stanovišť od jezu po most ukáže, jak řeka Morava ovlivnila vznik a život města.': 'Terénny program vo Veselí nad Moravou. Šesť stanovíšť od jazu po most ukáže, ako rieka Morava ovplyvnila vznik a život mesta.',
    'Šest pracovních listů k vycházce po městě a kolem vody: jez, ostrov, elektrárna, zámek, park a most.': 'Šesť pracovných listov k vychádzke po meste a okolo vody: jaz, ostrov, elektráreň, zámok, park a most.',
    'Výuka venku a programy, které za vámi přijedou.': 'Výučba vonku a programy, ktoré za vami prídu.',
    'Trasy v terénu se zastaveními a úkoly přes QR kód. Třída je projde sama s učitelem, bez průvodce a bez rezervace.': 'Trasy v teréne so zastaveniami a úlohami cez QR kód. Trieda ich prejde sama s učiteľom, bez sprievodcu a bez rezervácie.',
    'Vybrat trasu': 'Vybrať trasu',
    'Zdarma': 'Zadarmo',
    'OBJEVIT přírodu očima moderních technologií': 'OBJAVIŤ prírodu očami moderných technológií',
    'Program s interaktivními stanovišti, který přivezeme i s vybavením:': 'Program s interaktívnymi stanovišťami, ktorý privezieme aj s vybavením:',
    'Lovec přírody': 'Lovec prírody',
    'Příroda z ptačí perspektivy (dron)': 'Príroda z vtáčej perspektívy (dron)',
    'Poznej Bílé Karpaty': 'Spoznaj Biele Karpaty',
    'Domluvit termín': 'Dohodnúť termín',
    'Mobilní učebna': 'Mobilná učebňa',
    'Na několik hodin vytvoříme u vás zónu digitálních dovedností: AI detektiv, Kreativní inženýr, Digitální anatomie, Digitální badatel a AI urbanista. Program projektu KONEKT-ED.': 'Na niekoľko hodín u vás vytvoríme zónu digitálnych zručností: AI detektív, Kreatívny inžinier, Digitálna anatómia, Digitálny bádateľ a AI urbanista. Program projektu KONEKT-ED.',
    'Doporučení pro školy ve strategii': 'Odporúčania pre školy v stratégii',
    'Konkrétní kroky z česko-slovenské strategie: výuka venku, školní pozorování, setkání s pamětníky a pravidla v terénu.': 'Konkrétne kroky z česko-slovenskej stratégie: výučba vonku, školské pozorovania, stretnutia s pamätníkmi a pravidlá v teréne.',
    'Zobrazit doporučení': 'Zobraziť odporúčania',
    'Chcete program do své školy?': 'Chcete program do svojej školy?',
    'Napište nám, co učíte a kdy, a domluvíme termín i program.': 'Napíšte nám, čo učíte a kedy, a dohodneme termín aj program.',
    'Napsat e-mail': 'Napísať e-mail',
    '🏛️ Pro obce': '🏛️ Pre obce',
    'Co projekt nabízí obcím': 'Čo projekt ponúka obciam',
    'Akce pro vaše občany, pomoc s projekty v krajině a podklady o přírodě vašeho katastru. Všechno zdarma, pro obce na české i slovenské straně Bílých Karpat.': 'Akcie pre vašich občanov, pomoc s projektmi v krajine a podklady o prírode vášho katastra. Všetko zadarmo, pre obce na českej aj slovenskej strane Bielych Karpát.',
    'Akce v obci': 'Akcie v obci',
    'Pomoc s projekty': 'Pomoc s projektmi',
    'Podklady a data': 'Podklady a dáta',
    'Pro vaše občany': 'Pre vašich občanov',
    'Přijedeme za vámi, přivezeme vybavení a program připravíme. Vy zajistíte místo a pozvete občany.': 'Prídeme za vami, privezieme vybavenie a program pripravíme. Vy zabezpečíte miesto a pozvete občanov.',
    'Otevřený program na náves, k obecní slavnosti nebo ke škole. Lidé přicházejí průběžně a zkoušejí interaktivní stanoviště:': 'Otvorený program na námestie, k obecnej slávnosti alebo ku škole. Ľudia prichádzajú priebežne a skúšajú interaktívne stanovištia:',
    'Na několik hodin vytvoříme v obci zónu digitálních dovedností pro děti: AI detektiv, Kreativní inženýr, Digitální anatomie, Digitální badatel a AI urbanista. Program projektu KONEKT-ED.': 'Na niekoľko hodín vytvoríme v obci zónu digitálnych zručností pre deti: AI detektív, Kreatívny inžinier, Digitálna anatómia, Digitálny bádateľ a AI urbanista. Program projektu KONEKT-ED.',
    'Dronové snímky obce a krajiny': 'Snímky obce a krajiny z dronu',
    'Nasnímáme katastr, trasy nebo místa, na která jste hrdí, třeba nové výsadby. Snímky můžete použít na webu obce, v naučné stezce nebo v žádosti o dotaci. V CHKO létáme jen po schválení správou CHKO a mimo hnízdění, tedy v létě a na podzim.': 'Nasnímame kataster, trasy alebo miesta, na ktoré ste hrdí, napríklad nové výsadby. Snímky môžete použiť na webe obce, v náučnom chodníku alebo v žiadosti o dotáciu. V CHKO lietame len po schválení správou CHKO a mimo hniezdenia, teda v lete a na jeseň.',
    'Domluvit snímkování': 'Dohodnúť snímkovanie',
    'Pomoc s projekty v krajině': 'Pomoc s projektmi v krajine',
    'Chystáte sad, tůň, alej nebo péči o obecní louku? Pomůžeme vám od nápadu po žádost o dotaci.': 'Chystáte sad, jazierko, alej alebo starostlivosť o obecnú lúku? Pomôžeme vám od nápadu po žiadosť o dotáciu.',
    'Přihlaste záměr obce': 'Prihláste zámer obce',
    'Za dvě minuty nám napíšete, co chystáte v péči o krajinu, vodu, sucho nebo biodiverzitu. Ozveme se s nabídkou pomoci – s výběrem dotace, žádostí nebo studií.': 'Za dve minúty nám napíšete, čo chystáte v starostlivosti o krajinu, vodu, sucho alebo biodiverzitu. Ozveme sa s ponukou pomoci – s výberom dotácie, žiadosťou alebo štúdiou.',
    'Přihlásit záměr': 'Prihlásiť zámer',
    'Z čeho to financovat': 'Z čoho to financovať',
    'Přehled dotačních programů pro péči o krajinu a vodu – od OPŽP a Programu péče o krajinu po CLLD a krajské dotace.': 'Prehľad dotačných programov pre starostlivosť o krajinu a vodu – od OPŽP a Programu péče o krajinu po CLLD a krajské dotácie.',
    'Zobrazit zdroje': 'Zobraziť zdroje',
    'Jedenáct karet doporučení': 'Jedenásť kariet odporúčaní',
    'Praktické karty pro starosty a zastupitele: péče o obecní louky, staré stromy, invazní druhy, voda v krajině, cesty a šetrná turistika.': 'Praktické karty pre starostov a poslancov: starostlivosť o obecné lúky, staré stromy, invázne druhy, voda v krajine, cesty a šetrná turistika.',
    'Co může obec udělat': 'Čo môže obec urobiť',
    'Podklady a data o vaší obci': 'Podklady a dáta o vašej obci',
    'Pro rozhodování o území, územní plán nebo žádost o dotaci.': 'Na rozhodovanie o území, územný plán alebo žiadosť o dotáciu.',
    'Vaše obec v číslech': 'Vaša obec v číslach',
    'Počet dětí a seniorů, index stáří a srovnání se sousedy pro 106 obcí na obou stranách hranice.': 'Počet detí a seniorov, index starnutia a porovnanie so susedmi pre 106 obcí na oboch stranách hranice.',
    'Najít svou obec': 'Nájsť svoju obec',
    'Mapový portál': 'Mapový portál',
    'Katastr, chráněná území, biotopy, Natura 2000 i trasy projektu na jedné mapě. Před změnou využití pozemku tu ověříte, zda na něm nejsou cenné biotopy.': 'Kataster, chránené územia, biotopy, Natura 2000 aj trasy projektu na jednej mape. Pred zmenou využitia pozemku tu overíte, či na ňom nie sú cenné biotopy.',
    'Otevřít mapu': 'Otvoriť mapu',
    'Podklad o přírodních hodnotách katastru': 'Podklad o prírodných hodnotách katastra',
    'Přehled cenných luk, sadů, stromů a vody ve vašem katastru, který můžete použít při změně územního plánu. Na podzim ho obcím vysvětlíme na semináři.': 'Prehľad cenných lúk, sadov, stromov a vody vo vašom katastri, ktorý môžete použiť pri zmene územného plánu. Na jeseň ho obciam vysvetlíme na seminári.',
    'Tipy, které můžete sdílet ve zpravodaji, na webu obce nebo v rozhlase.': 'Tipy, ktoré môžete zdieľať v spravodaji, na webe obce alebo v rozhlase.',
    'Trasy s Karpíkem': 'Trasy s Karpíkom',
    'Rodinné trasy': 'Rodinné trasy',
    'Rodinné výlety s úkoly přes QR kód. Hodí se jako tip na víkend do zpravodaje.': 'Rodinné výlety s úlohami cez QR kód. Hodia sa ako tip na víkend do spravodaja.',
    'Zobrazit trasy': 'Zobraziť trasy',
    'Hry a kvíz': 'Hry a kvíz',
    'Karpaty Dabble, pexeso a kvíz o přírodě Bílých Karpat pro děti i dospělé.': 'Karpaty Dabble, pexeso a kvíz o prírode Bielych Karpát pre deti aj dospelých.',
    'Pro místní školu': 'Pre miestnu školu',
    'Pošlete škole odkaz na materiály a programy pro výuku o přírodě Bílých Karpat.': 'Pošlite škole odkaz na materiály a programy na výučbu o prírode Bielych Karpát.',
    'Domluvme se, co by pomohlo vaší obci': 'Dohodnime sa, čo by pomohlo vašej obci',
    'Rádi za vámi přijedeme a probereme, co v obci chystáte.': 'Radi za vami prídeme a preberieme, čo v obci chystáte.',

    // Pracovní listy (Pro školy a podstránky sad)
    'Pracovní listy, digitální balíčky a programy, se kterými můžete učit o přírodě Bílých Karpat ve třídě i venku. Pro 1. i 2. stupeň ZŠ a zdarma.': 'Pracovné listy, digitálne balíčky a programy, s ktorými môžete učiť o prírode Bielych Karpát v triede aj vonku. Pre 1. aj 2. stupeň ZŠ a zadarmo.',
    'Pracovní listy Bílých Karpat': 'Pracovné listy Bielych Karpát',
    'Výukové materiály zdarma pro školy a pedagogy. Vydejte se s dětmi poznávat pestrou přírodu Bílých Karpat! Prostřednictvím obrázků, příběhů, badatelských úkolů a her budou děti objevovat její zajímavé obyvatele, přírodní prostředí i souvislosti, které utvářejí zdejší krajinu.': 'Výučbové materiály zadarmo pre školy a pedagógov. Vydajte sa s deťmi spoznávať pestrú prírodu Bielych Karpát! Prostredníctvom obrázkov, príbehov, bádateľských úloh a hier budú deti objavovať jej zaujímavých obyvateľov, prírodné prostredie aj súvislosti, ktoré formujú miestnu krajinu.',
    'Vyberte si sadu': 'Vyberte si sadu',
    'Zvolte pracovní listy podle věku žáků a tématu, které vás zajímá.': 'Zvoľte pracovné listy podľa veku žiakov a témy, ktorá vás zaujíma.',
    'Stáhněte a vytiskněte': 'Stiahnite a vytlačte',
    'Stáhněte si pracovní listy zdarma. Můžete využít celou sadu nebo jen vybraná témata.': 'Stiahnite si pracovné listy zadarmo. Môžete využiť celú sadu alebo len vybrané témy.',
    'Pusťte se do objevování': 'Pustite sa do objavovania',
    'Pozorujte, hledejte, přemýšlejte a řešte úkoly. Pracujte samostatně, ve skupinách nebo společně s učitelem.': 'Pozorujte, hľadajte, premýšľajte a riešte úlohy. Pracujte samostatne, v skupinách alebo spolu s učiteľom.',
    'Poslouchejte, čtěte a objevujte dál': 'Počúvajte, čítajte a objavujte ďalej',
    'Využijte doprovodné příběhy, zvukové nahrávky, hry a další aktivity. Potřebné texty najdete také v metodické příručce.': 'Využite sprievodné príbehy, zvukové nahrávky, hry a ďalšie aktivity. Potrebné texty nájdete aj v metodickej príručke.',
    'Co budete potřebovat?': 'Čo budete potrebovať?',
    'Vytištěné pracovní listy': 'Vytlačené pracovné listy',
    '– celá sada nebo vybraná témata.': '– celá sada alebo vybrané témy.',
    'Psací potřeby': 'Písacie potreby',
    '– tužky, případně pastelky.': '– ceruzky, prípadne pastelky.',
    'Metodická příručka pro učitele': 'Metodická príručka pre učiteľov',
    '– vysvětlení, doporučení a texty doprovodných nahrávek.': '– vysvetlenia, odporúčania a texty sprievodných nahrávok.',
    'Volitelně:': 'Voliteľne:',
    'mobil, tablet nebo počítač s internetem pro přehrávání nahrávek a spuštění interaktivních her.': 'mobil, tablet alebo počítač s internetom na prehrávanie nahrávok a spustenie interaktívnych hier.',
    'Stačí stáhnout – připojení není potřeba': 'Stačí stiahnuť – pripojenie netreba',
    'Listy si stáhnete jednou a pak s nimi pracujete offline, ve třídě i v terénu bez Wi-Fi a mobilních dat. Nahrávky a hry přes QR kódy jsou bonus navíc, a když je pustit nejde, texty příběhů najdete v metodické příručce.': 'Listy si stiahnete raz a potom s nimi pracujete offline, v triede aj v teréne bez Wi-Fi a mobilných dát. Nahrávky a hry cez QR kódy sú bonus navyše, a keď ich pustiť nejde, texty príbehov nájdete v metodickej príručke.',
    'Vyberte si sadu pracovních listů': 'Vyberte si sadu pracovných listov',
    'Obálka pracovních listů 5 domovů Bílých Karpat': 'Obálka pracovných listov 5 domovov Bielych Karpát',
    'Obálka pracovních listů 6 záhad Bílých Karpat': 'Obálka pracovných listov 6 záhad Bielych Karpát',
    'Obálka pracovních listů Domovy Bílých Karpat': 'Obálka pracovných listov Domovy Bielych Karpát',
    '1. stupeň ZŠ': '1. stupeň ZŠ',
    '2. stupeň ZŠ': '2. stupeň ZŠ',
    '1. stupeň ZŠ · připravujeme': '1. stupeň ZŠ · pripravujeme',
    'Domovy Bílých Karpat': 'Domovy Bielych Karpát',
    '6 záhad Bílých Karpat': '6 záhad Bielych Karpát',
    'Záhady Bílých Karpat': 'Záhady Bielych Karpát',
    'Obálka pracovních listů Záhady Bílých Karpat': 'Obálka pracovných listov Záhady Bielych Karpát',
    'Pět přírodních domovů, jejich obyvatelé a příběhy, které dětem přiblíží život v Bílých Karpatech.': 'Päť prírodných domovov, ich obyvatelia a príbehy, ktoré deťom priblížia život v Bielych Karpatoch.',
    'Šest přírodních záhad, při kterých žáci zkoumají stopy, hledají příčiny a odhalují souvislosti.': 'Šesť prírodných záhad, pri ktorých žiaci skúmajú stopy, hľadajú príčiny a odhaľujú súvislosti.',
    'Obálka (PDF)': 'Obálka (PDF)',
    'Metodika (PDF)': 'Metodika (PDF)',
    'Průvodce pro pedagogy': 'Sprievodca pre pedagógov',
    'Operace H₂O': 'Operácia H₂O',
    'Dobrodružná cesta vody přírodou, od deště a pramene až po úpravu a čištění vody.': 'Dobrodružná cesta vody prírodou, od dažďa a prameňa až po úpravu a čistenie vody.',
    'Trasy v terénu se zastaveními a úkoly přes QR kód. Třída je projde sama s učitelem, bez průvodce a bez rezervace. Ke každé trase je PDF na přípravu výletu.': 'Trasy v teréne so zastaveniami a úlohami cez QR kód. Trieda ich prejde sama s učiteľom, bez sprievodcu a bez rezervácie. Ku každej trase je PDF na prípravu výletu.',
    'Domovy Bílých Karpat – pracovní listy pro 1. stupeň': 'Domovy Bielych Karpát – pracovné listy pre 1. stupeň',
    '6 záhad Bílých Karpat – pracovní listy pro 2. stupeň': '6 záhad Bielych Karpát – pracovné listy pre 2. stupeň',
    'Záhady Bílých Karpat – pracovní listy pro 2. stupeň': 'Záhady Bielych Karpát – pracovné listy pre 2. stupeň',
    'Pracovní listy Záhady Bílých Karpat pro 2. stupeň ZŠ: průvodce pro pedagogy, náhledy a PDF ke stažení zdarma.': 'Pracovné listy Záhady Bielych Karpát pre 2. stupeň ZŠ: sprievodca pre pedagógov, náhľady a PDF na stiahnutie zadarmo.',
    'Pracovní listy Domovy Bílých Karpat pro 1. stupeň ZŠ: průvodce pro pedagogy, náhledy a PDF ke stažení zdarma.': 'Pracovné listy Domovy Bielych Karpát pre 1. stupeň ZŠ: sprievodca pre pedagógov, náhľady a PDF na stiahnutie zadarmo.',
    'Pracovní listy 6 záhad Bílých Karpat pro 2. stupeň ZŠ: průvodce pro pedagogy, náhledy a PDF ke stažení zdarma.': 'Pracovné listy 6 záhad Bielych Karpát pre 2. stupeň ZŠ: sprievodca pre pedagógov, náhľady a PDF na stiahnutie zadarmo.',
    '› Pracovní listy': '› Pracovné listy',
    'Průvodce pracovními listy pro pedagogy 1. stupně': 'Sprievodca pracovnými listami pre pedagógov 1. stupňa',
    'Průvodce pracovními listy pro pedagogy 2. stupně': 'Sprievodca pracovnými listami pre pedagógov 2. stupňa',
    'Pět domovů · Pět příběhů': 'Päť domovov · Päť príbehov',
    'Šest přírodních prostředí · Šest záhad': 'Šesť prírodných prostredí · Šesť záhad',
    'Poznávejte přírodu jinak než z učebnice.': 'Spoznávajte prírodu inak ako z učebnice.',
    'Příroda ukrývá příběhy, které stojí za to rozluštit.': 'Príroda ukrýva príbehy, ktoré stojí za to rozlúštiť.',
    'Prostřednictvím ilustrací, příběhů a hravých úkolů děti objevují přírodu Bílých Karpat. Učí se pozorovat, hledat souvislosti a přemýšlet o tom, proč je důležité o přírodu pečovat.': 'Prostredníctvom ilustrácií, príbehov a hravých úloh deti objavujú prírodu Bielych Karpát. Učia sa pozorovať, hľadať súvislosti a premýšľať o tom, prečo je dôležité starať sa o prírodu.',
    'Kam zmizely orchideje? Proč je mrtvý strom plný života? A co se stane, když z krajiny začne mizet voda? Vydejte se se žáky po stopách skutečných přírodních záhad Bílých Karpat. Při jejich řešení budou pozorovat, porovnávat, hledat příčiny a odhalovat souvislosti mezi přírodou a činností člověka. Zjistí, proč některá prostředí potřebují naši péči a jak můžeme přispět k jejich ochraně.': 'Kam zmizli orchidey? Prečo je mŕtvy strom plný života? A čo sa stane, keď z krajiny začne miznúť voda? Vydajte sa so žiakmi po stopách skutočných prírodných záhad Bielych Karpát. Pri ich riešení budú pozorovať, porovnávať, hľadať príčiny a odhaľovať súvislosti medzi prírodou a činnosťou človeka. Zistia, prečo niektoré prostredia potrebujú našu starostlivosť a ako môžeme prispieť k ich ochrane.',
    'Metodická příručka – připravujeme': 'Metodická príručka – pripravujeme',
    'Základní údaje': 'Základné údaje',
    'Pro žáky 1.–5. ročníku ZŠ.': 'Pre žiakov 1. – 5. ročníka ZŠ.',
    'Pro žáky 6.–9. ročníku ZŠ.': 'Pre žiakov 6. – 9. ročníka ZŠ.',
    'Pět samostatných dvoustran.': 'Päť samostatných dvojstrán.',
    'Šest samostatných přírodních záhad.': 'Šesť samostatných prírodných záhad.',
    'Samostatná i skupinová práce.': 'Samostatná aj skupinová práca.',
    'Jednotlivá témata lze využít nezávisle na sobě.': 'Jednotlivé témy sa dajú využiť nezávisle od seba.',
    'Mapa lokalit a možnost navázat pozorováním v přírodě.': 'Mapa lokalít a možnosť nadviazať pozorovaním v prírode.',
    'Jak s pracovními listy pracovat?': 'Ako s pracovnými listami pracovať?',
    'Každý přírodní domov tvoří samostatnou dvoustranu, kterou lze využít podle probíraného učiva nebo jako součást celé série.': 'Každý prírodný domov tvorí samostatnú dvojstranu, ktorú možno využiť podľa preberaného učiva alebo ako súčasť celej série.',
    'V 1. a 2. ročníku doporučujeme společnou práci s učitelem, starší děti mohou úkoly řešit samostatně. Délka práce závisí na věku, schopnostech a zájmu žáků i prostoru pro diskusi.': 'V 1. a 2. ročníku odporúčame spoločnú prácu s učiteľom, staršie deti môžu úlohy riešiť samostatne. Dĺžka práce závisí od veku, schopností a záujmu žiakov aj od priestoru na diskusiu.',
    'Každá záhada představuje konkrétní přírodní prostředí a problém, který mají žáci vyřešit. Pracují s indiciemi, porovnávají informace a formulují vlastní závěry.': 'Každá záhada predstavuje konkrétne prírodné prostredie a problém, ktorý majú žiaci vyriešiť. Pracujú s indíciami, porovnávajú informácie a formulujú vlastné závery.',
    'Jednotlivé záhady lze využít samostatně podle probíraného učiva nebo postupně projít celou sérii. Délka práce závisí na tempu žáků a prostoru pro diskusi.': 'Jednotlivé záhady možno využiť samostatne podľa preberaného učiva alebo postupne prejsť celú sériu. Dĺžka práce závisí od tempa žiakov a priestoru na diskusiu.',
    'Od pracovního listu k objevování': 'Od pracovného listu k objavovaniu',
    'Příběhy obyvatel Bílých Karpat': 'Príbehy obyvateľov Bielych Karpát',
    'Krátké audionahrávky přes QR kód v pracovních listech. Bez internetu můžete příběhy dětem předčítat z metodické příručky.': 'Krátke audionahrávky cez QR kód v pracovných listoch. Bez internetu môžete príbehy deťom predčítať z metodickej príručky.',
    'Interaktivní hry': 'Interaktívne hry',
    'Postřehové hry Dabble a pexeso Otoč a najdi!, které navazují na pracovní listy.': 'Postrehové hry Dabble a pexeso Otoč a nájdi!, ktoré nadväzujú na pracovné listy.',
    'S Karpíkem do přírody': 'S Karpíkom do prírody',
    'Karpík je zvídavý obyvatel Bílých Karpat, který rád objevuje přírodu a hledá malé Strážce Bílých Karpat. Objevuje se na obálce a v závěru pracovních listů zve děti k dalšímu objevování a hraní. Jeho dobrodružství najdete přes QR kód na obálce.': 'Karpík je zvedavý obyvateľ Bielych Karpát, ktorý rád objavuje prírodu a hľadá malých Strážcov Bielych Karpát. Objavuje sa na obálke a v závere pracovných listov pozýva deti k ďalšiemu objavovaniu a hraniu. Jeho dobrodružstvá nájdete cez QR kód na obálke.',
    'Karpíkova dobrodružství': 'Karpíkove dobrodružstvá',
    'Audiokomentáře z Bílých Karpat': 'Audiokomentáre z Bielych Karpát',
    'Doplňující nahrávky přes QR kód přibližují jednotlivé lokality a přírodní zajímavosti. Texty jsou dostupné také v metodické příručce.': 'Doplňujúce nahrávky cez QR kód približujú jednotlivé lokality a prírodné zaujímavosti. Texty sú dostupné aj v metodickej príručke.',
    'Mapa přírodních záhad': 'Mapa prírodných záhad',
    'Přehled lokalit Bílých Karpat, ke kterým se jednotlivé případy vztahují. Lokality najdete i v mapovém portálu projektu.': 'Prehľad lokalít Bielych Karpát, ku ktorým sa jednotlivé prípady vzťahujú. Lokality nájdete aj v mapovom portáli projektu.',
    'Otevřít mapový portál': 'Otvoriť mapový portál',
    'Vyrazte pátrat do přírody': 'Vyrazte pátrať do prírody',
    'Závěrečná výzva k vlastnímu pozorování přírody. S aplikací Seek nebo iNaturalist mohou žáci pokračovat v objevování i mimo školní lavice a svá pozorování přidat do projektu.': 'Záverečná výzva na vlastné pozorovanie prírody. S aplikáciou Seek alebo iNaturalist môžu žiaci pokračovať v objavovaní aj mimo školských lavíc a svoje pozorovania pridať do projektu.',
    'Náhled pracovních listů': 'Náhľad pracovných listov',
    'Kliknutím stránku zvětšíte.': 'Kliknutím stránku zväčšíte.',
    'Materiály ke stažení': 'Materiály na stiahnutie',
    '2. stupeň ZŠ · připravujeme': '2. stupeň ZŠ · pripravujeme',
    'Vycházka po Veselí nad Moravou za vodou ve městě: jez, ostrov, malá vodní elektrárna, zámek, park a most nad řekou Moravou.': 'Vychádzka po Veselí nad Moravou za vodou v meste: jaz, ostrov, malá vodná elektráreň, zámok, park a most nad riekou Moravou.',
    'Všechny hry': 'Všetky hry',
    'Trasy v terénu s úkoly přes QR kód. Před výletem si s dětmi prohlédněte, co je na trase čeká.': 'Trasy v teréne s úlohami cez QR kód. Pred výletom si s deťmi pozrite, čo ich na trase čaká.',
    'Všechny výpravy': 'Všetky výpravy',
    'Celá Expedice Bílé Karpaty': 'Celá Expedícia Biele Karpaty',
    'Celé Dabble': 'Celé Dabble',
    'Celé Pexeso': 'Celé Pexeso',
    'Všechny Karpíkovy výpravy': 'Všetky Karpíkove výpravy',
    'Pracovní listy a digitální aktivity o přírodě Bílých Karpat pro 1. i 2. stupeň ZŠ. Zdarma ke stažení.': 'Pracovné listy a digitálne aktivity o prírode Bielych Karpát pre 1. aj 2. stupeň ZŠ. Zadarmo na stiahnutie.',
    'Stáhněte, vytiskněte a můžete začít. Připojení k internetu není potřeba.': 'Stiahnite, vytlačte a môžete začať. Pripojenie na internet netreba.',
    'Aktivity na tabuli, tablet nebo počítač.': 'Aktivity na tabuľu, tablet alebo počítač.',
    'Deset druhů na interaktivních kartách s audioprůvodcem a výzvou pro žáky.': 'Desať druhov na interaktívnych kartách s audiosprievodcom a výzvou pre žiakov.',
    'Postřehové hry pro dvojice žáků. Jedna hra trvá asi pět minut.': 'Postrehové hry pre dvojice žiakov. Jedna hra trvá asi päť minút.',
    'Trasy v terénu s úkoly přes QR kód. Třída je projde sama s učitelem.': 'Trasy v teréne s úlohami cez QR kód. Trieda ich prejde sama s učiteľom.',
    'Dvanáct otázek o přírodě Bílých Karpat, na tabuli nebo na počítači.': 'Dvanásť otázok o prírode Bielych Karpát, na tabuli alebo na počítači.',
    'Dabble': 'Dabble',
    'Pexeso': 'Pexeso',
    'Program OBJEVIT do vaší školy': 'Program OBJAVIŤ do vašej školy',
    'Přivezeme interaktivní stanoviště o přírodě a moderních technologiích, včetně dronu. Zdarma.': 'Privezieme interaktívne stanovištia o prírode a moderných technológiách, vrátane dronu. Zadarmo.',
    'Velká Javořina, nejvyšší vrchol Bílých Karpat': 'Veľká Javorina, najvyšší vrch Bielych Karpát',
    'Louky v Čertoryjích za večerního slunce': 'Lúky v Čertoryjích vo večernom slnku',
    'Foto: Jitka Říhová': 'Foto: Jitka Říhová'
  };

  var CS = {};
  Object.keys(SK).forEach(function (cs) { CS[SK[cs]] = cs; });

  // Patterns for Czech text with numbers or names inside (e.g. "Kapitola 3 z 8"); each is [RegExp, Slovak replacement].
  var PATTERNS = [
    [/^Strana (\d+)$/, 'Strana $1'],
    [/^Domovy Bílých Karpat – strana (\d+)$/, 'Domovy Bielych Karpát – strana $1'],
    [/^6 záhad Bílých Karpat – strana (\d+)$/, '6 záhad Bielych Karpát – strana $1'],
    [/^Záhady Bílých Karpat – strana (\d+)$/, 'Záhady Bielych Karpát – strana $1'],
    [/^Stáhnout pracovní listy \(PDF, (\d+) MB\)$/, 'Stiahnuť pracovné listy (PDF, $1 MB)'],
    [/^Stáhnout obálku \(PDF, A3, (\d+) MB\)$/, 'Stiahnuť obálku (PDF, A3, $1 MB)'],
    [/^Stáhnout pexeso \(PDF, (\d+) MB\)$/, 'Stiahnuť pexeso (PDF, $1 MB)'],
    [/^Otázka je u odborníka \((.+)\)\. Odpověď se tu objeví, jakmile odpoví\.$/, 'Otázka je u odborníka ($1). Odpoveď sa tu objaví, hneď ako odpovie.'],
    [/^\+(\d+) fotek$/, '+$1 fotiek'],
    [/^\+(\d+) fotky$/, '+$1 fotky'],
    [/^\+(\d+) fotka$/, '+$1 fotka'],
    [/^Scénář pro lektora \(PDF, (\d+) MB\)$/, 'Scenár pre lektora (PDF, $1 MB)'],
    [/^Badatelská mapa \(PDF, (\d+) MB\)$/, 'Bádateľská mapa (PDF, $1 MB)'],
    [/^Obrázková sada \(PDF, (\d+) MB\)$/, 'Obrázková sada (PDF, $1 MB)'],
    [/^(Město na vlnách – )?(Jez|Ostrov|Elektrárna|Zámek|Park|Most) – (pracovní|badatelský) list$/i, function (m, a, s, t) { var S = {Jez: 'Jaz', Ostrov: 'Ostrov', 'Elektrárna': 'Elektráreň', 'Zámek': 'Zámok', Park: 'Park', Most: 'Most'}; return (a ? 'Mesto na vlnách – ' : '') + S[s] + ' – ' + (t.toLowerCase() === 'pracovní' ? 'pracovný' : 'bádateľský') + ' list'; }],
    [/^Stáhnout metodické pokyny \(PDF, (\d+) MB\)$/, 'Stiahnuť metodické pokyny (PDF, $1 MB)']
  ];

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }

  function valid(l) { return l === 'sk' || l === 'cs' ? l : null; }

  function readStore(store, key) {
    try { return valid(window[store].getItem(key)); } catch (e) { return null; }
  }
  function writeStore(store, key, value) {
    try { window[store].setItem(key, value); } catch (e) {}
  }

  try { localStorage.removeItem(LEGACY_KEY); } catch (e) {}

  function localeLang() {
    var primary = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    return /^sk\b/i.test(primary) ? 'sk' : 'cs';
  }

  // Manual choice wins, then a ?lang= link (for this visit only), then the device locale.
  function detect() {
    var manual = readStore('localStorage', MANUAL_KEY);
    if (manual) return manual;
    var m = /[?&]lang=(sk|cs|cz)\b/i.exec(location.search);
    if (m) {
      var fromUrl = m[1].toLowerCase() === 'sk' ? 'sk' : 'cs';
      writeStore('sessionStorage', SESSION_KEY, fromUrl);
      return fromUrl;
    }
    return readStore('sessionStorage', SESSION_KEY) || localeLang();
  }

  var lang = detect();

  // Converts a known Czech or Slovak string to the current language; null if unknown.
  function convert(text) {
    var n = norm(text);
    if (!n) return null;
    var cs = Object.prototype.hasOwnProperty.call(SK, n) ? n : (Object.prototype.hasOwnProperty.call(CS, n) ? CS[n] : null);
    if (cs === null) {
      if (lang !== 'sk') return null;
      for (var i = 0; i < PATTERNS.length; i++) {
        if (PATTERNS[i][0].test(n)) return n.replace(PATTERNS[i][0], PATTERNS[i][1]);
      }
      return null;
    }
    return lang === 'sk' ? SK[cs] : cs;
  }

  function t(text) {
    var out = convert(text);
    return out === null ? text : out;
  }

  function translateTextNode(node) {
    var raw = node.nodeValue;
    var target = convert(raw);
    if (target === null || norm(raw) === target) return;
    node.nodeValue = raw.match(/^\s*/)[0] + target + raw.match(/\s*$/)[0];
  }

  var ATTRS = ['alt', 'title', 'aria-label', 'placeholder'];

  function translateElement(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var v = el.getAttribute(ATTRS[i]);
      if (v) {
        var out = convert(v);
        if (out !== null && out !== v) el.setAttribute(ATTRS[i], out);
      }
    }
    var skHref = el.getAttribute('data-sk-href');
    if (skHref) {
      if (!el.hasAttribute('data-cs-href')) el.setAttribute('data-cs-href', el.getAttribute('href'));
      el.setAttribute('href', lang === 'sk' ? skHref : el.getAttribute('data-cs-href'));
    }
    // Slovak audio is set as the element's src; removing it falls back to the original Czech <source>.
    var skSrc = el.getAttribute('data-sk-src');
    if (skSrc && el.nodeName === 'AUDIO') {
      var want = lang === 'sk' ? skSrc : null;
      if (el.getAttribute('src') !== want) {
        var wasPlaying = !el.paused;
        if (wasPlaying) el.pause();
        if (want) el.setAttribute('src', want); else el.removeAttribute('src');
        el.load();
        // load() drops the queued pause event, so notify the card's play button directly.
        if (wasPlaying) el.dispatchEvent(new Event('pause'));
      }
    }
  }

  function translateTree(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      var p = root.parentNode;
      if (p && p.nodeName !== 'SCRIPT' && p.nodeName !== 'STYLE') translateTextNode(root);
      return;
    }
    if (root.nodeType !== 1 || root.nodeName === 'SCRIPT' || root.nodeName === 'STYLE') return;
    translateElement(root);
    var els = root.querySelectorAll('[alt],[title],[aria-label],[placeholder],[data-sk-href],[data-sk-src]');
    for (var i = 0; i < els.length; i++) translateElement(els[i]);
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var pn = n.parentNode && n.parentNode.nodeName;
        return pn === 'SCRIPT' || pn === 'STYLE' ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(translateTextNode);
  }

  function translateHead() {
    document.documentElement.setAttribute('lang', lang === 'sk' ? 'sk' : 'cs');
    var title = convert(document.title);
    if (title !== null) document.title = title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      var d = convert(meta.getAttribute('content') || '');
      if (d !== null) meta.setAttribute('content', d);
    }
  }

  function syncSwitches() {
    var btns = document.querySelectorAll('.lang-switch [data-lang]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', String(btns[i].getAttribute('data-lang') === lang));
    }
  }

  function applyAll() {
    translateHead();
    translateTree(document.body);
    syncSwitches();
  }

  function setLang(next) {
    if (next !== 'sk' && next !== 'cs') return;
    lang = next;
    writeStore('localStorage', MANUAL_KEY, next);
    applyAll();
    document.dispatchEvent(new CustomEvent('innomethod:langchange', { detail: { lang: next } }));
  }

  // Pages that build their content with JavaScript add their own strings with extend()
  // and call apply() on what they have just rendered.
  function extend(dict, patterns) {
    Object.keys(dict || {}).forEach(function (cs) { SK[cs] = dict[cs]; CS[dict[cs]] = cs; });
    (patterns || []).forEach(function (p) { PATTERNS.push(p); });
  }

  window.innomethodI18n = {
    t: t,
    lang: function () { return lang; },
    setLang: setLang,
    extend: extend,
    apply: function (root) { translateTree(root || document.body); }
  };

  translateHead();

  // Translate content as the parser adds it, so Slovak visitors don't see a flash of Czech.
  var observer = null;
  if (lang === 'sk' && 'MutationObserver' in window) {
    observer = new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var added = records[i].addedNodes;
        for (var j = 0; j < added.length; j++) translateTree(added[j]);
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.lang-switch [data-lang]');
    if (!btn) return;
    e.preventDefault();
    setLang(btn.getAttribute('data-lang'));
  });

  document.addEventListener('DOMContentLoaded', function () {
    if (observer) { observer.disconnect(); observer = null; }
    applyAll();
  });
})();
