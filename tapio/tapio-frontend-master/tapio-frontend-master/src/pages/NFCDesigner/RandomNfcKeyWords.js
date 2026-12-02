 const NFC_WORDS = [
  // 🔹 Tap / Action Based
  "tapnow", "tapify", "tapzone", "tapspot", "tapcore",
  "tapline", "tapgrid", "tapnet", "tapdeck", "tapspace",
  "tapvault", "taploop", "tapchain", "tapshift", "tapedge",
  "tapforge", "tapbeam", "taplayer", "taproot", "tapmark",
  "tapglide", "taplink", "tapnode", "tapwave", "tapflux",

  // 🔹 NFC / Tech Feel
  "nfczone", "nfccore", "nfcspot", "nfcgrid", "nfcdeck",
  "nfchub", "nfcbridge", "nfcsync", "nfcpulse", "nfcwave",
  "nfcvault", "nfcbeam", "nfcflux", "nfcloop", "nfcedge",
  "nfcforge", "nfcshift", "nfcnode", "nfcchain", "nfcport",
  "nfcbase", "nfcflow", "nfcmark", "nfcroot", "nfclayer",

  // 🔹 Card / Identity
  "cardzone", "cardcore", "cardspace", "carddeck", "cardstack",
  "cardbase", "cardnest", "cardport", "carddock", "cardspot",
  "cardvault", "cardflux", "cardloop", "cardchain", "cardedge",
  "cardforge", "cardshift", "cardbeam", "cardmark", "cardroot",
  "cardglide", "cardflow", "cardnode", "cardlayer", "cardmesh",

  // 🔹 Link / Connection
  "linkzone", "linkcore", "linkdeck", "linkspace", "linkbase",
  "linknest", "linkbridge", "linksync", "linkflow", "linknode",
  "linkvault", "linkloop", "linkchain", "linkedge", "linkforge",
  "linkshift", "linkbeam", "linklayer", "linkroot", "linkmark",
  "linkglide", "linkflux", "linkmesh", "linkport", "linkpulse",

  // 🔹 Digital / Smart
  "digizone", "digiflow", "digibase", "diginode", "digisync",
  "digihub", "digisphere", "digipulse", "digicore", "digix",
  "digivault", "digiloop", "digichain", "digiedge", "digiforge",
  "digishift", "digibeam", "digilayer", "digiroot", "digimark",
  "digiglide", "digiflux", "digimesh", "digiport", "digistack",

  // 🔹 Profile / Identity
  "profilex", "profilezone", "profilecore", "profiledeck", "profilelink",
  "idzone", "idcore", "iddeck", "idspace", "idnode",
  "profilevault", "profilemesh", "profileshift", "profilebeam", "profileroot",
  "idvault", "idloop", "idchain", "idedge", "idforge",
  "idshift", "idbeam", "idlayer", "idroot", "idmark",

  // 🔹 Share / Social
  "sharehub", "sharezone", "sharelink", "shareflow", "sharesync",
  "sharedeck", "shareport", "sharebase", "sharex", "sharecore",
  "sharevault", "shareloop", "sharechain", "sharedge", "shareforge",
  "shareshift", "sharebeam", "sharelayer", "shareroot", "sharemark",
  "shareglide", "shareflux", "sharemesh", "sharepulse", "sharenode",

  // 🔹 Scan / QR
  "scanx", "scanzone", "scanflow", "scanhub", "scanport",
  "scanbase", "scanpro", "scanlink", "scanconnect", "scanwave",
  "scanvault", "scanloop", "scanchain", "scanedge", "scanforge",
  "scanshift", "scanbeam", "scanlayer", "scanroot", "scanmark",
  "scanglide", "scanflux", "scanmesh", "scannode", "scanpulse",

  // 🔹 Premium / Brand Feel
  "nexlink", "nexcard", "nexid", "nexhub", "nexport",
  "nexflow", "nexconnect", "nexspace", "nexcore", "nexsync",
  "nexvault", "nexloop", "nexchain", "nexedge", "nexforge",
  "nexshift", "nexbeam", "nexlayer", "nexroot", "nexmark",
  "nexglide", "nexflux", "nexmesh", "nexpulse", "nexnode",

  // 🔹 Modern Startup Style
  "linkly", "cardly", "taply", "idly", "sharely",
  "connectlyx", "linkify", "cardifyx", "tapster", "linkster",
  "taply", "scanly", "digifly", "profily", "nexly",
  "tappit", "linkit", "cardit", "scanit", "sharit",
  "tappify", "linkify", "cardify", "scanify", "sharify",

  // 🔹 Futuristic
  "quantap", "tapverse", "linkverse", "cardverse", "idverse",
  "tapnova", "linknova", "cardnova", "idnova", "digiverse",
  "tapxr", "linkxr", "cardxr", "idxr", "digixr",
  "tapmatrix", "linkmatrix", "cardmatrix", "tapgrid3", "linknexus",
  "tapai", "linkai", "cardai", "idai", "digiai",
  "tapchain3", "linkchain3", "cardchain3", "taporbit", "linkorbit",

  // 🔹 Utility / Platform Feel
  "cardstacker", "linkstack", "tapstack", "idstack", "profilekit",
  "cardkit", "linkkit", "tapkit", "idkit", "connectkit",
  "tapplatform", "linkplatform", "cardplatform", "scanplatform", "idplatform",
  "tapengine", "linkengine", "cardengine", "scanengine", "idengine",
  "tapsuite", "linksuite", "cardsuite", "scansuite", "idsuite",

  // 🔹 Vault / Secure Feel
  "tapvault", "linkvault", "cardvault", "idvault", "scanvault",
  "nexvault", "digvault", "profvault", "sharevault", "nfcvault",
  "tapsafe", "linksafe", "cardsafe", "idsafe", "scansafe",
  "taplock", "linklock", "cardlock", "idlock", "scanlock",
  "tapshield", "linkshield", "cardshield", "idshield", "nfcshield",

  // 🔹 Flow / Motion
  "tapflow", "linkflow", "cardflow", "idflow", "scanflow",
  "tapstream", "linkstream", "cardstream", "idstream", "nfcstream",
  "tapglide", "linkglide", "cardglide", "idglide", "scanglide",
  "tapslide", "linkslide", "cardslide", "idslide", "nfcslide",
  "tapdrift", "linkdrift", "carddrift", "iddrift", "nfcdrift",

  // 🔹 Hub / Network
  "taphub", "linkhub", "cardhub", "idhub", "scanhub",
  "tapnet", "linknet", "cardnet", "idnet", "nfcnet",
  "tapmesh", "linkmesh", "cardmesh", "idmesh", "nfcmesh",
  "tapcluster", "linkcluster", "cardcluster", "idcluster", "nfccluster",
  "tapgraph", "linkgraph", "cardgraph", "idgraph", "nfcgraph",

  // 🔹 Pulse / Signal
  "tappulse", "linkpulse", "cardpulse", "idpulse", "nfcpulse",
  "tapbeam", "linkbeam", "cardbeam", "idbeam", "nfcbeam",
  "tapwave", "linkwave", "cardwave", "idwave", "nfcwave",
  "tapsignal", "linksignal", "cardsignal", "idsignal", "nfcsignal",
  "tapfrequency", "linkfreq", "cardfreq", "idfreq", "nfcfreq",

  // 🔹 Pro / Elite
  "tappro", "linkpro", "cardpro", "idpro", "scanpro",
  "tapelite", "linkelite", "cardelite", "idelite", "nfcelite",
  "tapmax", "linkmax", "cardmax", "idmax", "nfcmax",
  "tapplus", "linkplus", "cardplus", "idplus", "nfcplus",
  "tapultra", "linkultra", "cardultra", "idultra", "nfcultra",

  // 🔹 Space / Dimension
  "tapspace", "linkspace", "cardspace", "idspace", "nfcspace",
  "taporbit", "linkorbit", "cardorbit", "idorbit", "nfcorbit",
  "tapfield", "linkfield", "cardfield", "idfield", "nfcfield",
  "tapzone", "linkzone", "cardzone", "idzone", "nfczone",
  "tapdomain", "linkdomain", "carddomain", "iddomain", "nfcdomain",

  // 🔹 Connect / Bridge
  "tapconnect", "linkconnect", "cardconnect", "idconnect", "nfcconnect",
  "tapbridge", "linkbridge", "cardbridge", "idbridge", "nfcbridge",
  "tapbind", "linkbind", "cardbind", "idbind", "nfcbind",
  "tapfuse", "linkfuse", "cardfuse", "idfuse", "nfcfuse",
  "tapmerge", "linkmerge", "cardmerge", "idmerge", "nfcmerge",

  // 🔹 Identity / Tag
  "taptag", "linktag", "cardtag", "idtag", "nfctag",
  "tapbadge", "linkbadge", "cardbadge", "idbadge", "nfcbadge",
  "taplabel", "linklabel", "cardlabel", "idlabel", "nfclabel",
  "taptoken", "linktoken", "cardtoken", "idtoken", "nfctoken",
  "tapstamp", "linkstamp", "cardstamp", "idstamp", "nfcstamp",

  // 🔹 Cloud / Sync
  "tapcloud", "linkcloud", "cardcloud", "idcloud", "nfccloud",
  "tapsync", "linksync", "cardsync", "idsync", "nfcsync",
  "tapcast", "linkcast", "cardcast", "idcast", "nfccast",
  "tapuplink", "linkuplink", "carduplink", "iduplink", "nfcuplink",
  "tapair", "linkair", "cardair", "idair", "nfcair",
];
export default NFC_WORDS