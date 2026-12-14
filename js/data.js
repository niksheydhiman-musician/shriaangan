// Edit this file to change products, categories and deities. Prices are DEMO values (INR).
window.CONFIG={whatsapp:'',instagram:'',facebook:'',newsletterUrl:'',freeShipAbove:999,shipFee:80};
// Angles and tilt are in degrees; use the same speed to keep items evenly spaced.
window.HERO_ORBIT=[
 {src:'assets/img/hero/orbit-peacock-poshak.webp',alt:'orbit_poshak',angle:0,scale:1,speed:1,tilt:-4,glow:.35,link:'#/shop?cat=clothing'},
 {src:'assets/img/hero/orbit-mukut.webp',alt:'orbit_mukut',angle:90,scale:.9,speed:1,tilt:3,glow:.8,link:'#/shop?cat=shringar'},
 {src:'assets/img/hero/orbit-haar.webp',alt:'orbit_haar',angle:180,scale:.95,speed:1,tilt:-3,glow:.85,link:'#/shop?cat=shringar'},
 {src:'assets/img/hero/orbit-kundal.webp',alt:'orbit_kundal',angle:270,scale:1.1,speed:1,tilt:4,glow:1,link:'#/shop?cat=shringar',hideMobile:true}
];
window.CATS=[
{id:'clothing',img:'cat-clothing.svg',en:'Idol Clothing',hi:'देव वस्त्र',subs:[
 {id:'laddu',en:'Laddu Gopal Dresses',hi:'लड्डू गोपाल पोशाक'},{id:'bal',en:'Bal Gopal Poshaks',hi:'बाल गोपाल पोशाक'},{id:'ganesh',en:'Ganesh Ji Clothes',hi:'गणेश जी के वस्त्र'},{id:'radha',en:'Radha Krishna Dresses',hi:'राधा कृष्ण पोशाक'},{id:'shiv',en:'Shiv Ji Clothes',hi:'शिव जी के वस्त्र'},{id:'otherc',en:'Other Deity Clothing',hi:'अन्य देव वस्त्र'}]},
{id:'shringar',img:'cat-shringar.svg',en:'Shringar & Jewellery',hi:'श्रृंगार एवं आभूषण',subs:[
 {id:'mukut',en:'Mukut',hi:'मुकुट'},{id:'mala',en:'Mala',hi:'माला'},{id:'kundal',en:'Kundal',hi:'कुंडल'},{id:'kada',en:'Kada',hi:'कड़ा'},{id:'bansuri',en:'Bansuri',hi:'बांसुरी'},{id:'haar',en:'Haar',hi:'हार'},{id:'otherj',en:'Other Idol Jewellery',hi:'अन्य आभूषण'}]},
{id:'accessories',img:'cat-accessories.svg',en:'Idol Accessories',hi:'मूर्ति सजावट',subs:[
 {id:'singhasan',en:'Singhasan',hi:'सिंहासन'},{id:'aasan',en:'Aasan',hi:'आसन'},{id:'chhatra',en:'Chhatra',hi:'छत्र'},{id:'backdrop',en:'Decorative Backdrops',hi:'सजावटी पृष्ठभूमि'},{id:'othera',en:'Other Accessories',hi:'अन्य सामग्री'}]},
{id:'puja',img:'cat-puja.svg',en:'Puja Essentials',hi:'पूजा सामग्री',subs:[
 {id:'kapoor',en:'Kapoor',hi:'कपूर'},{id:'dhoop',en:'Dhoopbatti',hi:'धूपबत्ती'},{id:'agarbatti',en:'Agarbatti',hi:'अगरबत्ती'},{id:'wicks',en:'Cotton Wicks',hi:'रुई की बत्तियाँ'},{id:'diyaacc',en:'Diya Accessories',hi:'दीपक सामग्री'},{id:'daily',en:'Everyday Puja Essentials',hi:'नित्य पूजा सामग्री'}]},
{id:'havan',img:'cat-havan.svg',en:'Havan Samagri',hi:'हवन सामग्री',subs:[
 {id:'aam',en:'Desi Aam Ki Lakdi',hi:'देसी आम की लकड़ी'},{id:'samidha',en:'Samidha',hi:'समिधा'},{id:'samagri',en:'Havan Samagri',hi:'हवन सामग्री'},{id:'otherh',en:'Other Havan Essentials',hi:'अन्य हवन सामग्री'}]}];
window.DEITIES=[{id:'krishna',en:'Shri Krishna',hi:'श्री कृष्ण'},{id:'ganesh',en:'Ganesh Ji',hi:'गणेश जी'},{id:'shiv',en:'Shiv Ji',hi:'शिव जी'},{id:'durga',en:'Maa Durga',hi:'माँ दुर्गा'},{id:'ram',en:'Ram Darbar',hi:'राम दरबार'},{id:'hanuman',en:'Hanuman Ji',hi:'हनुमान जी'},{id:'other',en:'Other Deities',hi:'अन्य देवता'}];
// deity:'all' = suitable for any deity. stock: number in stock (0 = out of stock). sale: discounted price (optional).
window.PRODUCTS=[
{id:'p1',cat:'clothing',sub:'laddu',deity:'krishna',price:699,sale:549,stock:12,img:'p1.svg',
 en:{n:'Traditional Red Laddu Gopal Poshak',d:'A red poshak with gold-toned trim for everyday dressing of Laddu Gopal.',m:'Fabric: sample',s:'Sizes: 0 to 6 (sample)'},hi:{n:'पारंपरिक लाल लड्डू गोपाल पोशाक',d:'लड्डू गोपाल के नित्य श्रृंगार के लिए सुनहरे किनारे वाली लाल पोशाक।',m:'कपड़ा: नमूना',s:'साइज़: 0 से 6 (नमूना)'}},
{id:'p2',cat:'clothing',sub:'ganesh',deity:'ganesh',price:449,stock:8,img:'p2.svg',
 en:{n:'Yellow Silk Ganesh Ji Vastra',d:'A yellow vastra set for Ganesh Ji idols.',m:'Fabric: sample',s:'Sizes: 3 to 9 inch (sample)'},hi:{n:'पीला रेशमी गणेश जी वस्त्र',d:'गणेश जी की मूर्ति के लिए पीले रंग का वस्त्र।',m:'कपड़ा: नमूना',s:'साइज़: 3 से 9 इंच (नमूना)'}},
{id:'p3',cat:'shringar',sub:'mukut',deity:'all',price:349,sale:299,stock:20,img:'p3.svg',
 en:{n:'Decorative Golden Mukut',d:'A golden-tone mukut for decorating idols.',m:'Material: sample',s:'Fits idols 4 to 8 inch (sample)'},hi:{n:'सजावटी सुनहरा मुकुट',d:'मूर्तियों के श्रृंगार के लिए सुनहरे रंग का मुकुट।',m:'सामग्री: नमूना',s:'4 से 8 इंच की मूर्ति के लिए (नमूना)'}},
{id:'p4',cat:'shringar',sub:'mala',deity:'all',price:199,stock:30,img:'p4.svg',
 en:{n:'Pearl Mala for Idols',d:'A pearl-bead mala with a small tassel.',m:'Material: sample',s:'Length: sample'},hi:{n:'मूर्ति के लिए मोती माला',d:'छोटे झब्बे वाली मोती की माला।',m:'सामग्री: नमूना',s:'लंबाई: नमूना'}},
{id:'p5',cat:'accessories',sub:'singhasan',deity:'all',price:1299,sale:1099,stock:5,img:'p5.svg',
 en:{n:'Traditional Brass Singhasan',d:'A brass-finish singhasan for the home mandir.',m:'Material: sample',s:'Size: sample'},hi:{n:'पारंपरिक पीतल सिंहासन',d:'घर के मंदिर के लिए पीतल जैसी फिनिश वाला सिंहासन।',m:'सामग्री: नमूना',s:'आकार: नमूना'}},
{id:'p6',cat:'havan',sub:'aam',deity:'all',price:249,stock:25,img:'p6.svg',
 en:{n:'Desi Aam Ki Lakdi for Havan',d:'Mango wood sticks for havan. Weight and pack details will be added with real inventory.',m:'Wood: mango',s:'Pack size: sample'},hi:{n:'हवन के लिए देसी आम की लकड़ी',d:'हवन के लिए आम की लकड़ी। वज़न और पैक की जानकारी वास्तविक स्टॉक के साथ जोड़ी जाएगी।',m:'लकड़ी: आम',s:'पैक: नमूना'}},
{id:'p7',cat:'puja',sub:'kapoor',deity:'all',price:99,stock:0,img:'p7.svg',
 en:{n:'Premium Kapoor',d:'Kapoor tablets for aarti and daily puja.',m:'Type: sample',s:'Pack size: sample'},hi:{n:'प्रीमियम कपूर',d:'आरती और नित्य पूजा के लिए कपूर की टिकिया।',m:'प्रकार: नमूना',s:'पैक: नमूना'}},
{id:'p8',cat:'puja',sub:'dhoop',deity:'all',price:129,stock:40,img:'p8.svg',
 en:{n:'Traditional Dhoopbatti',d:'Dhoopbatti for daily puja.',m:'Type: sample',s:'Pack size: sample'},hi:{n:'पारंपरिक धूपबत्ती',d:'नित्य पूजा के लिए धूपबत्ती।',m:'प्रकार: नमूना',s:'पैक: नमूना'}}];
// Festive tiles on the homepage. Change keys/links as festivals change (labels are in i18n.js).
window.FESTIVALS=[{k:'f1',l:'#/shop'},{k:'f2',l:'#/shop?cat=clothing&deity=krishna'},{k:'f3',l:'#/shop?deity=ganesh'},{k:'f4',l:'#/shop?deity=durga'},{k:'f5',l:'#/shop?deity=ram'},{k:'f6',l:'#/shop?cat=puja'}];
