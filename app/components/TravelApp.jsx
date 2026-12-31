"use client";

import React, { useEffect, useMemo, useState } from "react";

const translations = {
  vi: {
    navHome:"Trang chủ", navDestinations:"Điểm đến", navTrips:"Lịch trình", navServices:"Dịch vụ", navAbout:"Giới thiệu",
    heroSmall:"CHÀO MỪNG ĐẾN VỚI THÁI NGUYÊN", heroTitle:"Khám phá vẻ đẹp miền đất trà xanh",
    heroDesc:"Hành trình khám phá thiên nhiên, văn hóa và con người Thái Nguyên.", exploreBtn:"Khám phá ngay", sampleTripBtn:"Lịch trình mẫu",
    headerSearchPlaceholder:"Tìm kiếm địa điểm hoặc hoạt động", destinationSub:"KHÁM PHÁ", destinationTitle:"Điểm đến nổi bật",
    destinationDesc:"Những địa điểm không thể bỏ lỡ khi đến Thái Nguyên.", place1:"Hồ Núi Cốc", place1Desc:"Khám phá vẻ đẹp thơ mộng của hồ nước và núi non.",
    place2:"Đồi chè Tân Cương", place2Desc:"Trải nghiệm không gian xanh mát của những đồi chè.", place3:"ATK Định Hóa",
    place3Desc:"Khám phá cảnh quan thiên nhiên và văn hóa địa phương.", tripTitle:"Lựa chọn hành trình của bạn",
    tripDesc:"Chọn lịch trình phù hợp để bắt đầu chuyến đi.", detailTitle:"Chi tiết lịch trình", duration:"Thời gian", locations:"Địa điểm",
    estimatedCost:"Chi phí dự kiến", serviceSub:"DỊCH VỤ", serviceTitle:"Dịch vụ du lịch", serviceDesc:"Cung cấp những trải nghiệm tiện ích cho chuyến đi của bạn.",
    service1:"Ăn uống", service1Desc:"Khám phá ẩm thực và đặc sản địa phương.", service2:"Nghỉ ngơi", service2Desc:"Tìm kiếm khách sạn, homestay phù hợp.",
    service3:"Di chuyển", service3Desc:"Tham khảo các phương tiện di chuyển thuận tiện.", service4:"Trải nghiệm", service4Desc:"Tham gia các hoạt động khám phá và trải nghiệm.",
    aboutSub:"VỀ CHÚNG TÔI", aboutTitle:"THAI NGUYEN TRAVEL", aboutDesc:"Website giới thiệu du lịch Thái Nguyên, giúp du khách tìm hiểu các điểm đến, lựa chọn lịch trình và tham khảo những dịch vụ cần thiết cho chuyến đi.",
    backHome:"Về trang chủ", footerDesc:"Khám phá Thái Nguyên – Trải nghiệm những điều tuyệt vời.", chooseTrip:"Xem lịch trình", morning:"Buổi sáng", lunch:"Buổi trưa",
    afternoon:"Buổi chiều", map:"Xem bản đồ", museumActivity:"Tham quan Bảo tàng Văn hóa các dân tộc Việt Nam", lunchActivity:"Ăn trưa và nghỉ ngơi",
    teaActivity:"Tham quan đồi chè và trải nghiệm thưởng trà", lakeActivity:"Tham quan và khám phá cảnh quan Hồ Núi Cốc"
  },
  lo: {
    navHome:"ໜ້າຫຼັກ", navDestinations:"ສະຖານທີ່ທ່ຽວ", navTrips:"ກຳນົດການເດີນທາງ", navServices:"ບໍລິການ", navAbout:"ກ່ຽວກັບ",
    heroSmall:"ຍິນດີຕ້ອນຮັບສູ່ໄທງວຽນ", heroTitle:"ຄົ້ນພົບຄວາມງາມຂອງດິນແດນຊາຂຽວ",
    heroDesc:"ເດີນທາງຄົ້ນພົບທຳມະຊາດ ວັດທະນະທຳ ແລະ ຜູ້ຄົນໃນໄທງວຽນ.", exploreBtn:"ຄົ້ນພົບດຽວນີ້", sampleTripBtn:"ກຳນົດການຕົວຢ່າງ",
    headerSearchPlaceholder:"ຄົ້ນຫາສະຖານທີ່...", destinationSub:"ຄົ້ນພົບ", destinationTitle:"ສະຖານທີ່ທ່ຽວທີ່ໂດດເດັ່ນ",
    destinationDesc:"ສະຖານທີ່ທີ່ບໍ່ຄວນພາດເມື່ອມາຢ້ຽມຢາມໄທງວຽນ.", place1:"ທະເລສາບນຸຍກົກ", place1Desc:"ຄົ້ນພົບຄວາມງາມຂອງທະເລສາບ ແລະ ພູເຂົາ.",
    place2:"ເນີນສວນຊາເຕິນເກືອງ", place2Desc:"ສຳຜັດກັບບັນຍາກາດສີຂຽວຂອງສວນຊາ.", place3:"ATK ດິນຫົວ",
    place3Desc:"ຄົ້ນພົບທຳມະຊາດ ແລະ ວັດທະນະທຳທ້ອງຖິ່ນ.", tripTitle:"ເລືອກເສັ້ນທາງການເດີນທາງ",
    tripDesc:"ເລືອກກຳນົດການທີ່ເໝາະສົມສຳລັບທ່ານ.", detailTitle:"ລາຍລະອຽດກຳນົດການເດີນທາງ", duration:"ໄລຍະເວລາ", locations:"ສະຖານທີ່",
    estimatedCost:"ຄ່າໃຊ້ຈ່າຍໂດຍປະມານ", serviceSub:"ບໍລິການ", serviceTitle:"ບໍລິການທ່ອງທ່ຽວ", serviceDesc:"ບໍລິການທີ່ສະດວກສະບາຍສຳລັບການເດີນທາງຂອງທ່ານ.",
    service1:"ອາຫານ", service1Desc:"ຄົ້ນພົບອາຫານ ແລະ ອາຫານພິເສດທ້ອງຖິ່ນ.", service2:"ທີ່ພັກ", service2Desc:"ຄົ້ນຫາໂຮງແຮມ ແລະ ໂຮມສະເຕທີ່ເໝາະສົມ.",
    service3:"ການເດີນທາງ", service3Desc:"ຄົ້ນຫາວິທີການເດີນທາງທີ່ສະດວກ.", service4:"ປະສົບການ", service4Desc:"ເຂົ້າຮ່ວມກິດຈະກຳຄົ້ນພົບ ແລະ ປະສົບການໃໝ່.",
    aboutSub:"ກ່ຽວກັບພວກເຮົາ", aboutTitle:"THAI NGUYEN TRAVEL", aboutDesc:"ເວັບໄຊແນະນຳການທ່ອງທ່ຽວໃນໄທງວຽນ ຊ່ວຍໃຫ້ນັກທ່ອງທ່ຽວຄົ້ນພົບສະຖານທີ່ ເລືອກກຳນົດການ ແລະ ຄົ້ນຫາບໍລິການທ່ອງທ່ຽວ.",
    backHome:"ກັບໄປໜ້າຫຼັກ", footerDesc:"ຄົ້ນພົບໄທງວຽນ – ສຳຜັດປະສົບການທີ່ຍອດຢ້ຽມ.", chooseTrip:"ເບິ່ງກຳນົດການ", morning:"ຕອນເຊົ້າ", lunch:"ຕອນທ່ຽງ",
    afternoon:"ຕອນບ່າຍ", map:"ເບິ່ງແຜນທີ່", museumActivity:"ຢ້ຽມຊົມພິພິທະພັນວັດທະນະທຳຊົນເຜົ່າຫວຽດນາມ", lunchActivity:"ຮັບປະທານອາຫານທ່ຽງ ແລະ ພັກຜ່ອນ",
    teaActivity:"ຢ້ຽມຊົມສວນຊາ ແລະ ຊີມຊາ", lakeActivity:"ຢ້ຽມຊົມ ແລະ ຄົ້ນພົບທະເລສາບນຸຍກົກ"
  }
};

const trips = [
  {title:{vi:"Khám phá văn hóa Thái Nguyên",lo:"ຄົ້ນພົບວັດທະນະທຳໄທງວຽນ"},description:{vi:"Tìm hiểu văn hóa và thưởng thức đặc sản địa phương.",lo:"ຮຽນຮູ້ວັດທະນະທຳ ແລະ ຊີມອາຫານພິເສດທ້ອງຖິ່ນ."},duration:{vi:"1 ngày",lo:"1 ວັນ"},places:{vi:"2 địa điểm",lo:"2 ສະຖານທີ່"},cost:"500.000 - 700.000 VNĐ",schedule:[{time:"08:00 - 10:30",type:"morning",name:"museumActivity",address:"Bảo tàng Văn hóa các dân tộc Việt Nam, Thái Nguyên"},{time:"11:30 - 13:00",type:"lunch",name:"lunchActivity",address:"Thành phố Thái Nguyên"},{time:"14:00 - 16:30",type:"afternoon",name:"teaActivity",address:"Vùng chè Tân Cương, Thái Nguyên"}]},
  {title:{vi:"Du lịch thiên nhiên Hồ Núi Cốc",lo:"ທ່ອງທ່ຽວທຳມະຊາດທະເລສາບນຸຍກົກ"},description:{vi:"Tận hưởng cảnh quan hồ nước và không gian thiên nhiên.",lo:"ຊົມທິວທັດທະເລສາບ ແລະ ທຳມະຊາດທີ່ສວຍງາມ."},duration:{vi:"1 ngày",lo:"1 ວັນ"},places:{vi:"1 địa điểm chính",lo:"1 ສະຖານທີ່ຫຼັກ"},cost:"400.000 - 600.000 VNĐ",schedule:[{time:"08:00 - 11:00",type:"morning",name:"lakeActivity",address:"Khu du lịch Hồ Núi Cốc, Thái Nguyên"},{time:"11:30 - 13:00",type:"lunch",name:"lunchActivity",address:"Khu vực Hồ Núi Cốc, Thái Nguyên"},{time:"14:00 - 16:30",type:"afternoon",name:"lakeActivity",address:"Khu du lịch Hồ Núi Cốc, Thái Nguyên"}]},
  {title:{vi:"Hành trình khám phá Thái Nguyên 2 ngày",lo:"ການເດີນທາງຄົ້ນພົບໄທງວຽນ 2 ວັນ"},description:{vi:"Khám phá văn hóa, đồi chè và cảnh quan thiên nhiên.",lo:"ຄົ້ນພົບວັດທະນະທຳ ສວນຊາ ແລະ ທຳມະຊາດ."},duration:{vi:"2 ngày",lo:"2 ວັນ"},places:{vi:"3 địa điểm",lo:"3 ສະຖານທີ່"},cost:"1.200.000 - 1.800.000 VNĐ",schedule:[{time:"Ngày 1 - 08:00",type:"morning",name:"museumActivity",address:"Bảo tàng Văn hóa các dân tộc Việt Nam, Thái Nguyên"},{time:"Ngày 1 - 14:00",type:"afternoon",name:"teaActivity",address:"Vùng chè Tân Cương, Thái Nguyên"},{time:"Ngày 2 - 08:00",type:"morning",name:"lakeActivity",address:"Khu du lịch Hồ Núi Cốc, Thái Nguyên"}]}
];

const destinationCards = [
  {key:"nui-coc",category:"nature",region:"dai-tu",search:"hồ núi cốc thiên nhiên",title:"place1",desc:"place1Desc",image:"https://images.unsplash.com/photo-1501785888041-af3ef285b470",alt:"Hồ Núi Cốc Thái Nguyên",meta:["Thiên nhiên","Xã Phú Xuân"]},
  {key:"tan-cuong",category:"experience",region:"thai-nguyen",search:"đồi chè tân cương trải nghiệm trà",title:"place2",desc:"place2Desc",image:"https://commons.wikimedia.org/wiki/Special:FilePath/Tan_Cuong_Tea_culture.jpg",alt:"Văn hóa trà Tân Cương, Thái Nguyên",meta:["Trải nghiệm","Xã Tân Cương"]},
  {key:"atk",category:"culture",region:"dinh-hoa",search:"atk định hóa văn hóa lịch sử",title:"place3",desc:"place3Desc",image:"https://commons.wikimedia.org/wiki/Special:FilePath/ATK%20DH%20Thai%20Nguyen.JPG",alt:"Khu di tích lịch sử ATK Định Hóa, Thái Nguyên",meta:["Văn hóa","Xã Phú Đình"]}
];

const destinationDetails = {
  "nui-coc":{title:"Hồ Núi Cốc",image:destinationCards[0].image,imageAlt:"Hồ Núi Cốc Thái Nguyên",author:"Ảnh: Unsplash · Minh họa",intro:"Hồ Núi Cốc là điểm đến thiên nhiên nổi bật với mặt hồ rộng, đảo nhỏ và khung cảnh núi rừng xanh mát.",address:"Xã Phú Xuân, huyện Đại Từ, tỉnh Thái Nguyên",hours:"07:00 - 17:30 hàng ngày",ticket:"Tham quan khu vực: 30.000 - 60.000 VNĐ",duration:"2 - 3 giờ",source:"Cổng thông tin du lịch Thái Nguyên",checked:"Ngày kiểm tra: 30/12/2026",map:"Hồ Núi Cốc, Thái Nguyên",verified:true},
  "tan-cuong":{title:"Đồi chè Tân Cương",image:destinationCards[1].image,imageAlt:"Văn hóa trà Tân Cương, Thái Nguyên",author:"Ảnh: Wikimedia Commons · Văn hóa trà Tân Cương",intro:"Đồi chè Tân Cương mang đến không gian xanh bạt ngàn, trải nghiệm hái chè và thưởng thức trà địa phương.",address:"Xã Tân Cương, thành phố Thái Nguyên",hours:"07:00 - 18:00 hàng ngày",ticket:"Miễn phí; trải nghiệm chè có phí riêng",duration:"2 - 4 giờ",source:"Cổng thông tin du lịch Thái Nguyên",checked:"Ngày kiểm tra: 30/12/2026",map:"Đồi chè Tân Cương, Thái Nguyên",verified:false},
  "atk":{title:"ATK Định Hóa",image:destinationCards[2].image,imageAlt:"Khu di tích lịch sử ATK Định Hóa, Thái Nguyên",author:"Ảnh: Wikimedia Commons · ATK Định Hóa",intro:"ATK Định Hóa là khu di tích lịch sử gắn với thời kỳ kháng chiến, nơi du khách có thể tìm hiểu văn hóa và lịch sử địa phương.",address:"Huyện Định Hóa, tỉnh Thái Nguyên",hours:"08:00 - 17:00 hàng ngày",ticket:"Tham quan: 20.000 - 40.000 VNĐ",duration:"2 - 3 giờ",source:"Cổng thông tin du lịch Thái Nguyên",checked:"Ngày kiểm tra: 30/12/2026",map:"ATK Định Hóa, Thái Nguyên",verified:true}
};

const heroSlides = [
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=85",
  "https://commons.wikimedia.org/wiki/Special:FilePath/Tan_Cuong_Tea_culture.jpg",
];

function normalize(value){return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();}

export default function App({ initialLanguage = "vi", page = "home", routeMode = "fixed" }){
  const [language,setLanguage]=useState(initialLanguage);
  const [menuOpen,setMenuOpen]=useState(false);
  const [keyword,setKeyword]=useState("");
  const [type,setType]=useState("");
  const [region,setRegion]=useState("");
  const [selectedTrip,setSelectedTrip]=useState(0);
  const [detailKey,setDetailKey]=useState(null);
  const [reportMessage,setReportMessage]=useState("");
  const [heroSlide,setHeroSlide]=useState(0);
  const t=translations[language];
  const selected=trips[selectedTrip];
  const detail=detailKey?destinationDetails[detailKey]:null;
  useEffect(()=>{document.documentElement.lang=language;localStorage.setItem("websiteLanguage",language);},[language]);
  useEffect(()=>{
    const page=document.querySelector(".travel-page-enter");
    const timer=setTimeout(()=>page?.classList.add("language-ready"),750);
    return ()=>clearTimeout(timer);
  },[]);
  useEffect(()=>{
    if(page!== "home") return;
    const timer=setInterval(()=>{
      setHeroSlide(current=>(current+1)%heroSlides.length);
    },5000);
    return ()=>clearInterval(timer);
  },[page]);
  useEffect(()=>{
    if(routeMode==="shared"){
      const stored=localStorage.getItem("websiteLanguage");
      if(stored==="lo"||stored==="vi") setLanguage(stored);
    }
  },[routeMode]);
  useEffect(()=>{document.body.classList.toggle("detail-open",!!detail);},[detail]);
  const visibleCards=useMemo(()=>destinationCards.filter(card=>{
    const haystack=normalize(`${card.search} ${t[card.title]} ${t[card.desc]} ${card.meta.join(" ")}`);
    return (!keyword||haystack.includes(normalize(keyword))) && (!type||card.category===type) && (!region||card.region===region);
  }),[keyword,type,region,t]);
  const changeLanguage=(value)=>{
    if (value===language) return;
    const page=document.querySelector(".travel-page-enter");
    if(page) page.classList.add("language-leave");
    setTimeout(()=>{
      setLanguage(value);
      localStorage.setItem("websiteLanguage",value);
      document.documentElement.lang=value;
      if(routeMode==="fixed") window.history.replaceState(null,"",value==="lo"?"/lo":"/vi");
      if(page){
        page.classList.remove("language-leave");
        page.classList.add("language-ready");
        page.classList.add("language-enter");
        setTimeout(()=>page.classList.remove("language-enter"),750);
      }
    },120);
  };
  const submitSearch=(event)=>{event.preventDefault();document.getElementById("destinations").scrollIntoView({behavior:"smooth"});};
  const clearFilters=()=>{setKeyword("");setType("");setRegion("");};
  const openDetail=(key)=>{setDetailKey(key);setReportMessage("");};
  const closeDetail=()=>setDetailKey(null);
  return <div className="travel-page-enter">
    <header className="header"><div className="container nav">
      <a href={routeMode==="shared"?(language==="lo"?"/lo":"/vi"):"#home"} className="logo">THAI NGUYEN <span>TRAVEL</span></a>
      <form className="header-search" onSubmit={submitSearch}><input value={keyword} onChange={e=>setKeyword(e.target.value)} placeholder={t.headerSearchPlaceholder} aria-label="Tìm điểm đến"/><button>Tìm kiếm</button></form>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>Menu</button>
      <nav className={`menu ${menuOpen?"open":""}`}><a href={routeMode==="shared"?(language==="lo"?"/lo":"/vi"):"#home"}>{t.navHome}</a><a href="/trips">{t.navTrips}</a><a href="/services">{t.navServices}</a><a href="/about">{t.navAbout}</a></nav>
      <div className="language-switch"><button className={language==="vi"?"active":""} onClick={()=>changeLanguage("vi")}>VI</button><button className={language==="lo"?"active":""} onClick={()=>changeLanguage("lo")}>LA</button></div>
    </div></header>
    {page==="home"&&<section className="hero" id="home">
      {heroSlides.map((image,index)=><div key={image} className={`hero-slide ${index===heroSlide?"active":""}`} style={{backgroundImage:`url("${image}")`}}/>)}
      <div className="hero-content"><p className="hero-small">{t.heroSmall}</p><h1>{t.heroTitle}</h1><p>{t.heroDesc}</p><a href="#destinations" className="btn">{t.exploreBtn}</a><a href="/trips" className="btn btn-outline">{t.sampleTripBtn}</a></div>
    </section>}
    {page==="home"&&<section className="section" id="destinations"><div className="container"><div className="section-heading"><p className="sub-title">{t.destinationSub}</p><h2>{t.destinationTitle}</h2><p>{t.destinationDesc}</p></div>
      <div className="destination-filters"><label><span>Loại hình</span><select value={type} onChange={e=>setType(e.target.value)}><option value="">Tất cả loại hình</option><option value="nature">Thiên nhiên</option><option value="culture">Văn hóa</option><option value="experience">Trải nghiệm</option></select></label><label><span>Khu vực</span><select value={region} onChange={e=>setRegion(e.target.value)}><option value="">Tất cả khu vực</option><option value="dai-tu">Huyện Đại Từ</option><option value="thai-nguyen">Thành phố Thái Nguyên</option><option value="dinh-hoa">Huyện Định Hóa</option></select></label><button onClick={clearFilters}>Xóa bộ lọc</button></div>
      <div className="destination-grid">{visibleCards.map(card=><div className="destination-card" key={card.key} role="button" tabIndex="0" onClick={()=>openDetail(card.key)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" ")openDetail(card.key);}}><img src={card.image} alt={card.alt}/><div className="card-content"><h3>{t[card.title]}</h3><p className="card-meta">{card.meta.map((x,i)=><span key={x}>{i?" · ":""}{x}</span>)}</p><p>{t[card.desc]}</p></div></div>)}</div>
    </div></section>}
    {detail&&<section className="detail-page open"><div className="detail-page__bar"><button className="detail-back" onClick={closeDetail}>Quay lại</button><span className="detail-page__brand">THAI NGUYEN <b>TRAVEL</b></span></div><div className="detail-page__scroll"><div className="detail-hero"><img src={detail.image} alt={detail.imageAlt}/><div className="detail-hero__shade"/><div className="detail-hero__content"><span className={`verified-badge ${detail.verified?"":"pending"}`}>{detail.verified?"Bảng xác minh":"Đang xác minh"}</span><h2>{detail.title}</h2><p>{detail.author}</p></div></div><div className="detail-content"><p className="detail-intro">{detail.intro}</p><div className="detail-facts">{[[ "Địa chỉ",detail.address],["Giờ mở cửa",detail.hours],["Giá vé",detail.ticket],["Thời gian nên dành",detail.duration]].map(([label,value])=><div className="detail-fact" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div><div className="detail-source"><span>Nguồn</span><strong>{detail.source}</strong><small>{detail.checked}</small></div><div className="detail-actions"><a className="detail-map" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(detail.map)}`} target="_blank" rel="noreferrer">Mở trong Google Maps</a><button className="detail-report" onClick={()=>setReportMessage("Cảm ơn bạn. Thông tin phản hồi đã được ghi nhận để kiểm tra.")}>Báo thông tin sai</button></div><p className="detail-report-message">{reportMessage}</p></div></div></section>}
    {page==="trips"&&<section className="section trip-section" id="trips"><div className="container"><div className="section-heading"><p className="sub-title">TRIP 01</p><h2>{t.tripTitle}</h2><p>{t.tripDesc}</p></div><div className="trip-grid">{trips.map((trip,index)=><div className={`trip-card ${index===selectedTrip?"selected":""}`} key={trip.title.vi}><h3>{trip.title[language]}</h3><p>{trip.description[language]}</p><button onClick={()=>setSelectedTrip(index)}>{t.chooseTrip}</button></div>)}</div><div className="section-heading detail-heading"><p className="sub-title">TRIP 02</p><h2>{t.detailTitle}</h2></div><div className="trip-detail"><h3>{selected.title[language]}</h3><div className="info-grid"><div className="info-item"><span>{t.duration}</span><strong>{selected.duration[language]}</strong></div><div className="info-item"><span>{t.locations}</span><strong>{selected.places[language]}</strong></div><div className="info-item"><span>{t.estimatedCost}</span><strong>{selected.cost}</strong></div></div><div className="schedule">{selected.schedule.map(item=><div className="schedule-item" key={item.time}><h4>{t[item.type]} - {item.time}</h4><p>{t[item.name]}</p><a className="map-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.address)}`} target="_blank" rel="noreferrer">{t.map}</a></div>)}</div></div></div></section>}
    {page==="services"&&<section className="section" id="services"><div className="container"><div className="section-heading"><p className="sub-title">{t.serviceSub}</p><h2>{t.serviceTitle}</h2><p>{t.serviceDesc}</p></div><div className="service-grid">{[1,2,3,4].map(n=><div className="service-card" key={n}><div className="service-icon"/><h3>{t[`service${n}`]}</h3><p>{t[`service${n}Desc`]}</p></div>)}</div></div></section>}
    {page==="about"&&<section className="section about-section" id="about"><div className="container"><div className="about-content"><p className="sub-title">{t.aboutSub}</p><h2>{t.aboutTitle}</h2><p>{t.aboutDesc}</p><a href={language==="lo"?"/lo":"/vi"} className="btn">{t.backHome}</a></div></div></section>}
    <footer className="footer"><div className="container"><h3>THAI NGUYEN TRAVEL</h3><p>{t.footerDesc}</p><p>© 2026 THAI NGUYEN TRAVEL. All rights reserved.</p></div></footer>
  </div>;
}
