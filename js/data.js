// COVID-19 Data Dashboard Baseline Dataset
const BASELINE_DATA = {
  meta: {
    lastUpdated: "31.05.20 • 23:59 GMT",
    cases: 6150482,
    casesChange: "+124,102",
    fatalities: 370506,
    fatalitiesChange: "+4,084",
    activeCases: 3045430,
    recoveries: 2734546
  },
  totalCases: [
  {
    "country": "USA",
    "style": "width:199.76%; max-width: 86% !important;",
    "value": "1816820",
    "change": "+23290"
  },
  {
    "country": "Brz",
    "style": "width:54.78%; max-width: 86% !important;",
    "value": "498440",
    "change": "+30102"
  },
  {
    "country": "Rus",
    "style": "width:43.56%; max-width: 86% !important;",
    "value": "396575",
    "change": "+8952"
  },
  {
    "country": "Spa",
    "style": "width:31.46%; max-width: 86% !important;",
    "value": "286308",
    "change": "+664"
  },
  {
    "country": "UK",
    "style": "width:29.92%; max-width: 86% !important;",
    "value": "272826",
    "change": "+1604"
  },
  {
    "country": "Ita",
    "style": "width:25.52%; max-width: 86% !important;",
    "value": "232664",
    "change": "+416"
  },
  {
    "country": "Fra",
    "style": "width:20.68%; max-width: 86% !important;",
    "value": "188625",
    "change": "+1828"
  },
  {
    "country": "Ger",
    "style": "width:20.13%; max-width: 86% !important;",
    "value": "183294",
    "change": "+275"
  },
  {
    "country": "Ind",
    "style": "width:19.91%; max-width: 86% !important;",
    "value": "181827",
    "change": "+8336"
  },
  {
    "country": "Tur",
    "style": "width:17.93%; max-width: 86% !important;",
    "value": "163103",
    "change": "+983"
  },
  {
    "country": "Per",
    "style": "width:17.05%; max-width: 86% !important;",
    "value": "155671",
    "change": "+7386"
  },
  {
    "country": "Irn",
    "style": "width:16.28%; max-width: 86% !important;",
    "value": "148950",
    "change": "+2282"
  },
  {
    "country": "Chi",
    "style": "width:10.34%; max-width: 86% !important;",
    "value": "94858",
    "change": "+4220"
  },
  {
    "country": "Can",
    "style": "width:9.9%; max-width: 86% !important;",
    "value": "90190",
    "change": "+772"
  },
  {
    "country": "Mex",
    "style": "width:9.24%; max-width: 86% !important;",
    "value": "84627",
    "change": "+3227"
  },
  {
    "country": "KSA",
    "style": "width:9.13%; max-width: 86% !important;",
    "value": "83384",
    "change": "+1618"
  }
],
  activeCases: [
  {
    "country": "USA",
    "style": "width:129.36%; max-width: 86% !important;",
    "value": "1176025",
    "change": ""
  },
  {
    "country": "Brz",
    "style": "width:29.04%; max-width: 86% !important;",
    "value": "264235",
    "change": ""
  },
  {
    "country": "Rus",
    "style": "width:24.64%; max-width: 86% !important;",
    "value": "224551",
    "change": ""
  },
  {
    "country": "Spa",
    "style": "width:6.82%; max-width: 86% !important;",
    "value": "62225",
    "change": ""
  },
  {
    "country": "UK",
    "style": "",
    "value": "N/A",
    "change": ""
  },
  {
    "country": "Ita",
    "style": "width:4.73%; max-width: 86% !important;",
    "value": "43691",
    "change": ""
  },
  {
    "country": "Fra",
    "style": "width:10.01%; max-width: 86% !important;",
    "value": "91586",
    "change": ""
  },
  {
    "country": "Ger",
    "style": "width:0.99%; max-width: 86% !important;",
    "value": "9794",
    "change": ""
  },
  {
    "country": "Ind",
    "style": "width:9.79%; max-width: 86% !important;",
    "value": "89706",
    "change": ""
  },
  {
    "country": "Tur",
    "style": "width:3.41%; max-width: 86% !important;",
    "value": "31604",
    "change": ""
  },
  {
    "country": "Per",
    "style": "width:9.24%; max-width: 86% !important;",
    "value": "84853",
    "change": ""
  },
  {
    "country": "Irn",
    "style": "width:2.64%; max-width: 86% !important;",
    "value": "24389",
    "change": ""
  },
  {
    "country": "Chi",
    "style": "width:5.83%; max-width: 86% !important;",
    "value": "53430",
    "change": ""
  },
  {
    "country": "Can",
    "style": "width:3.85%; max-width: 86% !important;",
    "value": "35014",
    "change": ""
  },
  {
    "country": "Mex",
    "style": "width:1.65%; max-width: 86% !important;",
    "value": "15602",
    "change": ""
  },
  {
    "country": "KSA",
    "style": "width:2.64%; max-width: 86% !important;",
    "value": "24012",
    "change": ""
  }
],
  growthByNumber: [
  {
    "country": "Brz",
    "topValue": "+30102",
    "style": "height:418px",
    "subValue": "+30102"
  },
  {
    "country": "USA",
    "topValue": "+23290",
    "style": "height:323px",
    "subValue": "+23290"
  },
  {
    "country": "Rus",
    "topValue": "+8952",
    "style": "height:124px",
    "subValue": "+8952"
  },
  {
    "country": "Ind",
    "topValue": "+8336",
    "style": "height:115px",
    "subValue": "+8336"
  },
  {
    "country": "Per",
    "topValue": "+7386",
    "style": "height:102px",
    "subValue": "+7386"
  },
  {
    "country": "Chi",
    "topValue": "+4220",
    "style": "height:58px",
    "subValue": "+4220"
  },
  {
    "country": "Mex",
    "topValue": "+3227",
    "style": "height:44px",
    "subValue": "+3227"
  },
  {
    "country": "Pak",
    "topValue": "+2429",
    "style": "height:33px",
    "subValue": "+2429"
  }
],
  growthByPercent: [
  {
    "country": "Brz",
    "topValue": "+13%",
    "style": "height:199.2835px",
    "subValue": "+13%"
  },
  {
    "country": "USA",
    "topValue": "+2%",
    "style": "height:31.31px",
    "subValue": "+2%"
  },
  {
    "country": "Rus",
    "topValue": "+4%",
    "style": "height:64.356px",
    "subValue": "+4%"
  },
  {
    "country": "Ind",
    "topValue": "+10%",
    "style": "height:158.7975px",
    "subValue": "+10%"
  },
  {
    "country": "Per",
    "topValue": "+10%",
    "style": "height:147.777px",
    "subValue": "+10%"
  },
  {
    "country": "Chi",
    "topValue": "+9%",
    "style": "height:132.9125px",
    "subValue": "+9%"
  },
  {
    "country": "Mex",
    "topValue": "+26%",
    "style": "height:404.1935px",
    "subValue": "+26%"
  },
  {
    "country": "Pak",
    "topValue": "+6%",
    "style": "height:97.7895px",
    "subValue": "+6%"
  }
],
  fatalitiesByNumber: [
  {
    "country": "USA",
    "style": "width:192%; max-width: 85% !important",
    "value": "105557",
    "change": "+1015"
  },
  {
    "country": "UK",
    "style": "width:69%; max-width: 85% !important",
    "value": "38376",
    "change": "+215"
  },
  {
    "country": "Ita",
    "style": "width:60%; max-width: 85% !important",
    "value": "33340",
    "change": "+111"
  },
  {
    "country": "Brz",
    "style": "width:52%; max-width: 85% !important",
    "value": "28834",
    "change": "+890"
  },
  {
    "country": "Fra",
    "style": "width:52%; max-width: 85% !important",
    "value": "28771",
    "change": "+57"
  },
  {
    "country": "Spa",
    "style": "width:49%; max-width: 85% !important",
    "value": "27125",
    "change": "+4"
  },
  {
    "country": "Bel",
    "style": "width:17%; max-width: 85% !important",
    "value": "9453",
    "change": "+23"
  },
  {
    "country": "Mex",
    "style": "width:17%; max-width: 85% !important",
    "value": "9415",
    "change": "+371"
  },
  {
    "country": "Ger",
    "style": "width:15%; max-width: 85% !important",
    "value": "8600",
    "change": "+6"
  },
  {
    "country": "Irn",
    "style": "width:14%; max-width: 85% !important",
    "value": "7734",
    "change": "+57"
  },
  {
    "country": "Can",
    "style": "width:13%; max-width: 85% !important",
    "value": "7073",
    "change": "+94"
  },
  {
    "country": "Ned",
    "style": "width:11%; max-width: 85% !important",
    "value": "5951",
    "change": "+20"
  },
  {
    "country": "Ind",
    "style": "width:9%; max-width: 85% !important",
    "value": "5185",
    "change": "+205"
  },
  {
    "country": "Chn",
    "style": "width:8%; max-width: 85% !important",
    "value": "4634",
    "change": "+0"
  },
  {
    "country": "Rus",
    "style": "width:8%; max-width: 85% !important",
    "value": "4555",
    "change": "+181"
  },
  {
    "country": "Tur",
    "style": "width:8%; max-width: 85% !important",
    "value": "4515",
    "change": "+26"
  }
],
  fatalitiesByRate: [
  {
    "country": "USA",
    "style": "width:31.9%; max-width: 85% !important",
    "value": "5.8%",
    "change": ""
  },
  {
    "country": "UK",
    "style": "width:77.55%; max-width: 85% !important",
    "value": "14.1%",
    "change": ""
  },
  {
    "country": "Ita",
    "style": "width:78.65%; max-width: 85% !important",
    "value": "14.3%",
    "change": ""
  },
  {
    "country": "Brz",
    "style": "width:31.9%; max-width: 85% !important",
    "value": "5.8%",
    "change": ""
  },
  {
    "country": "Fra",
    "style": "width:84.15%; max-width: 85% !important",
    "value": "15.3%",
    "change": ""
  },
  {
    "country": "Spa",
    "style": "width:52.25%; max-width: 85% !important",
    "value": "9.5%",
    "change": ""
  },
  {
    "country": "Bel",
    "style": "width:89.1%; max-width: 85% !important",
    "value": "16.2%",
    "change": ""
  },
  {
    "country": "Mex",
    "style": "width:61.05%; max-width: 85% !important",
    "value": "11.1%",
    "change": ""
  },
  {
    "country": "Ger",
    "style": "width:25.85%; max-width: 85% !important",
    "value": "4.7%",
    "change": ""
  },
  {
    "country": "Irn",
    "style": "width:28.6%; max-width: 85% !important",
    "value": "5.2%",
    "change": ""
  },
  {
    "country": "Can",
    "style": "width:42.9%; max-width: 85% !important",
    "value": "7.8%",
    "change": ""
  },
  {
    "country": "Ned",
    "style": "width:70.95%; max-width: 85% !important",
    "value": "12.9%",
    "change": ""
  },
  {
    "country": "Ind",
    "style": "width:15.95%; max-width: 85% !important",
    "value": "2.9%",
    "change": ""
  },
  {
    "country": "Chn",
    "style": "width:30.8%; max-width: 85% !important",
    "value": "5.6%",
    "change": ""
  },
  {
    "country": "Rus",
    "style": "width:6.05%; max-width: 85% !important",
    "value": "1.1%",
    "change": ""
  },
  {
    "country": "Tur",
    "style": "width:15.4%; max-width: 85% !important",
    "value": "2.8%",
    "change": ""
  }
],
  spread: [
  {
    "style": "width: 55%; height: 55%",
    "country": "USA",
    "stat": ""
  },
  {
    "style": "width: 23%; height: 23%",
    "country": "Brazil",
    "stat": ""
  },
  {
    "style": "width: 27%; height: 27%",
    "country": "Russia",
    "stat": ""
  },
  {
    "style": "width: 60%; height: 60%",
    "country": "Spain",
    "stat": ""
  },
  {
    "style": "width: 40%; height: 40%",
    "country": "UK",
    "stat": ""
  },
  {
    "style": "width: 38%; height: 38%",
    "country": "Italy",
    "stat": ""
  },
  {
    "style": "width: 28%; height: 28%",
    "country": "France",
    "stat": ""
  },
  {
    "style": "width: 22%; height: 22%",
    "country": "Germany",
    "stat": ""
  },
  {
    "style": "width: 1%; height: 1%",
    "country": "India",
    "stat": ""
  },
  {
    "style": "width: 19%; height: 19%",
    "country": "Turkey",
    "stat": ""
  },
  {
    "style": "width: 48%; height: 48%",
    "country": "Peru",
    "stat": ""
  },
  {
    "style": "width: 18%; height: 18%",
    "country": "Iran",
    "stat": ""
  },
  {
    "style": "width: 49%; height: 49%",
    "country": "Chile",
    "stat": ""
  },
  {
    "style": "width: 24%; height: 24%",
    "country": "Canada",
    "stat": ""
  },
  {
    "style": "width: 49%; height: 49%",
    "country": "Mexico",
    "stat": ""
  },
  {
    "style": "width: 24%; height: 24%",
    "country": "Saudi Arabia",
    "stat": ""
  }
],
  trend7Days: [
    { day: "24", val: 188.0, label: "May 24", cases: 5350120, newCases: "+98,400" },
    { day: "25", val: 233.0, label: "May 25", cases: 5480300, newCases: "+102,100" },
    { day: "26", val: 279.0, label: "May 26", cases: 5600450, newCases: "+105,800" },
    { day: "27", val: 332.0, label: "May 27", cases: 5725900, newCases: "+112,500" },
    { day: "28", val: 390.0, label: "May 28", cases: 5860200, newCases: "+118,300" },
    { day: "29", val: 453.0, label: "May 29", cases: 6010800, newCases: "+121,400" },
    { day: "30", val: 515.0, label: "May 30", cases: 6150482, newCases: "+124,102" }
  ],
  countryMeta: {
  "USA": {
    "name": "United States",
    "flag": "\ud83c\uddfa\ud83c\uddf8",
    "pop": "331.0M",
    "casesPerMil": 5488,
    "testsPerMil": 341021,
    "recRate": 68.2
  },
  "Brz": {
    "name": "Brazil",
    "flag": "\ud83c\udde7\ud83c\uddf7",
    "pop": "212.6M",
    "casesPerMil": 2344,
    "testsPerMil": 68902,
    "recRate": 64.5
  },
  "Rus": {
    "name": "Russia",
    "flag": "\ud83c\uddf7\ud83c\uddfa",
    "pop": "145.9M",
    "casesPerMil": 2717,
    "testsPerMil": 215000,
    "recRate": 74.1
  },
  "UK": {
    "name": "United Kingdom",
    "flag": "\ud83c\uddec\ud83c\udde7",
    "pop": "67.8M",
    "casesPerMil": 4222,
    "testsPerMil": 298000,
    "recRate": 71.0
  },
  "Spa": {
    "name": "Spain",
    "flag": "\ud83c\uddea\ud83c\uddf8",
    "pop": "46.7M",
    "casesPerMil": 6128,
    "testsPerMil": 250000,
    "recRate": 78.4
  },
  "Ita": {
    "name": "Italy",
    "flag": "\ud83c\uddee\ud83c\uddf9",
    "pop": "60.4M",
    "casesPerMil": 3848,
    "testsPerMil": 195000,
    "recRate": 82.3
  },
  "Fra": {
    "name": "France",
    "flag": "\ud83c\uddeb\ud83c\uddf7",
    "pop": "65.3M",
    "casesPerMil": 2891,
    "testsPerMil": 180000,
    "recRate": 76.5
  },
  "Ger": {
    "name": "Germany",
    "flag": "\ud83c\udde9\ud83c\uddea",
    "pop": "83.2M",
    "casesPerMil": 2197,
    "testsPerMil": 220000,
    "recRate": 91.2
  },
  "Ind": {
    "name": "India",
    "flag": "\ud83c\uddee\ud83c\uddf3",
    "pop": "1.38B",
    "casesPerMil": 132,
    "testsPerMil": 62000,
    "recRate": 88.5
  },
  "Tur": {
    "name": "Turkey",
    "flag": "\ud83c\uddf9\ud83c\uddf7",
    "pop": "84.3M",
    "casesPerMil": 1937,
    "testsPerMil": 165000,
    "recRate": 85.0
  },
  "Per": {
    "name": "Peru",
    "flag": "\ud83c\uddf5\ud83c\uddea",
    "pop": "33.0M",
    "casesPerMil": 4970,
    "testsPerMil": 110000,
    "recRate": 69.4
  },
  "Iran": {
    "name": "Iran",
    "flag": "\ud83c\uddee\ud83c\uddf7",
    "pop": "84.0M",
    "casesPerMil": 1785,
    "testsPerMil": 75000,
    "recRate": 80.1
  },
  "Chl": {
    "name": "Chile",
    "flag": "\ud83c\udde8\ud83c\uddf1",
    "pop": "19.1M",
    "casesPerMil": 5214,
    "testsPerMil": 180000,
    "recRate": 83.2
  },
  "Can": {
    "name": "Canada",
    "flag": "\ud83c\udde8\ud83c\udde6",
    "pop": "37.7M",
    "casesPerMil": 2410,
    "testsPerMil": 210000,
    "recRate": 89.0
  },
  "Chn": {
    "name": "China",
    "flag": "\ud83c\udde8\ud83c\uddf3",
    "pop": "1.44B",
    "casesPerMil": 57,
    "testsPerMil": 110000,
    "recRate": 94.3
  },
  "S.A": {
    "name": "Saudi Arabia",
    "flag": "\ud83c\uddf8\ud83c\udde6",
    "pop": "34.8M",
    "casesPerMil": 2500,
    "testsPerMil": 140000,
    "recRate": 81.5
  },
  "Mex": {
    "name": "Mexico",
    "flag": "\ud83c\uddf2\ud83c\uddfd",
    "pop": "128.9M",
    "casesPerMil": 698,
    "testsPerMil": 35000,
    "recRate": 73.0
  },
  "Bel": {
    "name": "Belgium",
    "flag": "\ud83c\udde7\ud83c\uddea",
    "pop": "11.6M",
    "casesPerMil": 5040,
    "testsPerMil": 240000,
    "recRate": 79.0
  },
  "Neth": {
    "name": "Netherlands",
    "flag": "\ud83c\uddf3\ud83c\uddf1",
    "pop": "17.4M",
    "casesPerMil": 2660,
    "testsPerMil": 190000,
    "recRate": 84.0
  }
}
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = BASELINE_DATA;
}
