
const products=[
{name:"Nine Months of You",price:4.99,category:"Pregnancy Journal",image:"https://public-files.gumroad.com/yxffm4dn2m9s2qc3rhcwp8tik9mz",buyLink:"https://pagespausestudio.gumroad.com/l/vqger",description:"An 82-page printable pregnancy journal with a 40-week guided layout to document your journey, memories and special moments throughout all nine months."},
{name:"Her Ramadan",price:14.99,category:"Ramadan Planner for Women",image:"images/g.jpg",buyLink:"https://pagespausestudio.gumroad.com/l/oloayb",description:"A 30-day guided Ramadan planner and journal for women, to organise your goals, worship, routines and reflections, gently."},
{name:"Why Do I Do That?",price:7.00,priceLabel:"$7+",category:"Personality Quiz & Workbook",image:"https://public-files.gumroad.com/8qszmm5tk7ebbqt5wzsv1dp6t3f8",buyLink:"https://pagespausestudio.gumroad.com/l/WhyDoIDoThat",description:"A reflective personality quiz and 82-page workbook to explore your patterns, thoughts and behaviours. A gentle self-reflection tool, not a clinical test."},
{name:"The First Conversation",price:14.99,category:"A Mother's Guide",image:"https://public-files.gumroad.com/n1lsxln8zbkr32o48s56lzstaktl",buyLink:"https://pagespausestudio.gumroad.com/l/xfupe",description:"A mother's guide for her daughter's first period and puberty, created to make an important conversation easier, calmer and more reassuring."}
];

const list=document.getElementById("productList");
products.forEach(p=>{const c=document.createElement("div");c.className="card";
c.innerHTML=`<img loading="lazy" src="${p.image}" alt="${p.name} cover"><h3>${p.name}</h3><p class="cat">${p.category}</p><p>${p.description}</p><p class="price">${p.priceLabel||"$"+p.price.toFixed(2)}</p><a class="btn" href="product.html?name=${encodeURIComponent(p.name)}">View Product</a>`;
list.appendChild(c);});
