(function(){
  var data={
    "@context":"https://schema.org",
    "@type":"LocalBusiness",
    "name":"Gallier Fundraising",
    "description":"Locally owned fundraising company serving schools, sports teams, churches and nonprofits in Southeast and East Texas since 1995.",
    "url":"https://gallierfundraising.com/",
    "logo":"https://gallierfund.github.io/gallierfundraising/logo.png",
    "image":"https://gallierfund.github.io/gallierfundraising/logo.png",
    "telephone":"+1-409-790-1024",
    "foundingDate":"1995",
    "address":{"@type":"PostalAddress","addressLocality":"Beaumont","addressRegion":"TX","addressCountry":"US"},
    "areaServed":["Beaumont, TX","Port Arthur, TX","Orange, TX","Lufkin, TX","Nacogdoches, TX","Tyler, TX","Southeast Texas","East Texas"],
    "makesOffer":[
      {"@type":"Offer","itemOffered":{"@type":"Service","name":"Christmas Store school fundraiser"}},
      {"@type":"Offer","itemOffered":{"@type":"Service","name":"SmartCard discount card fundraiser"}},
      {"@type":"Offer","itemOffered":{"@type":"Service","name":"World's Finest Chocolate fundraiser"}},
      {"@type":"Offer","itemOffered":{"@type":"Service","name":"MoneyDolly online fundraising"}},
      {"@type":"Offer","itemOffered":{"@type":"Service","name":"Popcorn, gummy bear and cookie dough fundraisers"}}
    ]
  };
  var s=document.createElement('script');
  s.type='application/ld+json';
  s.text=JSON.stringify(data);
  document.head.appendChild(s);
})();
