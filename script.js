const states = [
  ["AL", "Alabama", "01"],
  ["AK", "Alaska", "02"],
  ["AZ", "Arizona", "04"],
  ["AR", "Arkansas", "05"],
  ["CA", "California", "06"],
  ["CO", "Colorado", "08"],
  ["CT", "Connecticut", "09"],
  ["DE", "Delaware", "10"],
  ["DC", "Washington, DC", "11"],
  ["FL", "Florida", "12"],
  ["GA", "Georgia", "13"],
  ["HI", "Hawaii", "15"],
  ["ID", "Idaho", "16"],
  ["IL", "Illinois", "17"],
  ["IN", "Indiana", "18"],
  ["IA", "Iowa", "19"],
  ["KS", "Kansas", "20"],
  ["KY", "Kentucky", "21"],
  ["LA", "Louisiana", "22"],
  ["ME", "Maine", "23"],
  ["MD", "Maryland", "24"],
  ["MA", "Massachusetts", "25"],
  ["MI", "Michigan", "26"],
  ["MN", "Minnesota", "27"],
  ["MS", "Mississippi", "28"],
  ["MO", "Missouri", "29"],
  ["MT", "Montana", "30"],
  ["NE", "Nebraska", "31"],
  ["NV", "Nevada", "32"],
  ["NH", "New Hampshire", "33"],
  ["NJ", "New Jersey", "34"],
  ["NM", "New Mexico", "35"],
  ["NY", "New York", "36"],
  ["NC", "North Carolina", "37"],
  ["ND", "North Dakota", "38"],
  ["OH", "Ohio", "39"],
  ["OK", "Oklahoma", "40"],
  ["OR", "Oregon", "41"],
  ["PA", "Pennsylvania", "42"],
  ["RI", "Rhode Island", "44"],
  ["SC", "South Carolina", "45"],
  ["SD", "South Dakota", "46"],
  ["TN", "Tennessee", "47"],
  ["TX", "Texas", "48"],
  ["UT", "Utah", "49"],
  ["VT", "Vermont", "50"],
  ["VA", "Virginia", "51"],
  ["WA", "Washington", "53"],
  ["WV", "West Virginia", "54"],
  ["WI", "Wisconsin", "55"],
  ["WY", "Wyoming", "56"],
];

const codeByFips = Object.fromEntries(states.map(([code, , fips]) => [fips, code]));
const stateByCode = Object.fromEntries(
  states.map(([code, name, fips]) => [code, { code, name, fips }]),
);

const labelOffsets = {
  CT: [22, 10],
  DC: [16, 18],
  DE: [20, 12],
  FL: [24, 18],
  MA: [32, -4],
  MD: [18, 18],
  NH: [22, -4],
  NJ: [18, 14],
  RI: [34, 12],
  VT: [10, -18],
};

let programs = [
  {
    state: "NC",
    name: "Duke University",
    city: "Durham",
    type: "Private",
    tuition: "$42,000/year",
    observation: "50 verified physical therapy observation hours with a licensed PT.",
    prerequisites:
      "Bachelor's degree plus anatomy, physiology, biology, chemistry, physics, psychology, statistics, and English/writing.",
    application:
      "Pre-2025 demo record. Apply through PTCAS and verify current deadlines, fees, and course rules on Duke's official DPT page.",
    url: "https://medschool.duke.edu/education/health-professions-education-programs/doctor-physical-therapy-program/admissions/dpt",
  },
  {
    state: "NC",
    name: "East Carolina University",
    city: "Greenville",
    type: "Public",
    tuition: "$8,200/year in-state",
    observation: "40 to 100 PT exposure hours shown as a pre-2025 demo range.",
    prerequisites:
      "Bachelor's degree plus anatomy and physiology, biology, chemistry, physics, psychology, statistics, and social science coursework.",
    application:
      "Pre-2025 demo record. Confirm residency tuition, PTCAS instructions, GPA minimums, and interviews with ECU.",
    url: "https://physicaltherapy.ecu.edu/",
  },
  {
    state: "NC",
    name: "Elon University",
    city: "Elon",
    type: "Private",
    tuition: "$48,900/year",
    observation: "Observation experience reviewed through the PTCAS supporting information section.",
    prerequisites:
      "Bachelor's degree plus anatomy, physiology, psychology, statistics, biomechanics or physics, and biology or exercise physiology.",
    application:
      "Pre-2025 demo record. Apply through PTCAS and verify the active cost sheet and prerequisite list with Elon.",
    url: "https://www.elon.edu/u/academics/health-sciences/dpt/admission-requirements/",
  },
  {
    state: "NC",
    name: "High Point University",
    city: "High Point",
    type: "Private",
    tuition: "$45,800/year",
    observation: "PT exposure recommended; exact required hours should be verified with the program.",
    prerequisites:
      "Bachelor's degree plus anatomy, physiology, biology, chemistry, physics, psychology, statistics, and exercise science-oriented coursework.",
    application:
      "Pre-2025 demo record. Verify current admissions cycle requirements, interview expectations, and tuition through High Point.",
    url: "https://www.highpoint.edu/physicaltherapy/",
  },
  {
    state: "NC",
    name: "Methodist University",
    city: "Fayetteville",
    type: "Private",
    tuition: "$39,500/year",
    observation: "PT observation or work experience recommended; exact hour minimum should be verified.",
    prerequisites:
      "Bachelor's degree, PTCAS application, three recommendations; GRE not required in the pre-2025 demo profile.",
    application:
      "Pre-2025 demo record. Verify current prerequisites, recommendation rules, and fees with Methodist.",
    url: "https://www.methodist.edu/academics/program/dpt/admissions/",
  },
  {
    state: "NC",
    name: "UNC Chapel Hill",
    city: "Chapel Hill",
    type: "Public",
    tuition: "$18,400/year in-state",
    observation: "PT observation or direct patient-care experience expected; exact hour minimum should be verified.",
    prerequisites:
      "Bachelor's degree plus anatomy, physiology, biology, chemistry, physics, psychology, statistics, and humanities/social science coursework.",
    application:
      "Pre-2025 demo record. Check UNC's Division of Physical Therapy page for current tuition, GPA, and application details.",
    url: "https://www.med.unc.edu/healthsciences/physical/",
  },
  {
    state: "NC",
    name: "Western Carolina University",
    city: "Cullowhee",
    type: "Public",
    tuition: "$7,700/year in-state",
    observation: "Volunteer or paid PT aide hours under a licensed PT, verified through PTCAS.",
    prerequisites:
      "Bachelor's degree plus biology, anatomy and physiology, chemistry, physics, psychology, statistics, and medical terminology or related coursework.",
    application:
      "Pre-2025 demo record. Verify prerequisites, deadlines, and program cost on Western Carolina's official DPT page.",
    url: "https://www.wcu.edu/learn/programs/physical-therapy-dpt/index.aspx",
  },
  {
    state: "NC",
    name: "Wingate University",
    city: "Wingate / Charlotte area",
    type: "Private",
    tuition: "$42,500/year",
    observation: "PT observation experience recommended; exact hour minimum should be verified.",
    prerequisites:
      "Bachelor's degree plus anatomy, physiology, biology, chemistry, physics, psychology, statistics, and exercise science coursework.",
    application:
      "Pre-2025 demo record. Verify requirements for the active cycle through Wingate's graduate physical therapy page.",
    url: "https://www.wingate.edu/academics/graduate/physical-therapy",
  },
  {
    state: "NC",
    name: "Winston-Salem State University",
    city: "Winston-Salem",
    type: "Public",
    tuition: "$8,900/year in-state",
    observation: "Observation or PT exposure hours expected; exact hour minimum should be verified.",
    prerequisites:
      "Bachelor's degree plus anatomy and physiology, biology, chemistry, physics, psychology, statistics, and additional liberal arts/science coursework.",
    application:
      "Pre-2025 demo record. Check WSSU's current DPT admissions page for prerequisites, deadlines, tuition, and verification.",
    url: "https://www.wssu.edu/academics/colleges-and-departments/school-of-health-sciences/department-of-physical-therapy/",
  },
];

const commonPrerequisites = [
  "Bachelor's degree",
  "Anatomy and physiology",
  "Biology",
  "Chemistry",
  "Physics",
  "Psychology",
  "Statistics",
  "Program-specific electives or grade/currency rules",
];

function eastCoastProgram(state, name, city, type, tuition, url, notes = "") {
  return {
    state,
    name,
    city,
    type,
    tuition,
    observation: [
      "PT observation, volunteer, aide, or patient-care exposure commonly recommended or required.",
      "Verify exact hour minimum and accepted settings with the program.",
    ],
    prerequisites: commonPrerequisites,
    application: [
      "Pre-2025 demo record.",
      notes ||
        "Verify current admissions cycle requirements, tuition, observation hours, and prerequisites on the official DPT page.",
    ],
    url,
  };
}

programs.push(
  eastCoastProgram("ME", "University of New England", "Portland", "Private", "$42,000/year", "https://www.une.edu/wchp/physical-therapy"),
  eastCoastProgram("NH", "Franklin Pierce University", "Manchester", "Private", "$42,500/year", "https://www.franklinpierce.edu/academics/programs/doctor-physical-therapy.html"),
  eastCoastProgram("VT", "University of Vermont", "Burlington", "Public", "$25,800/year in-state", "https://www.uvm.edu/cnhs/rehabilitation_and_movement_science/doctor_physical_therapy"),
  eastCoastProgram("MA", "Boston University", "Boston", "Private", "$61,000/year", "https://www.bu.edu/sargent/academics/departments-programs/physical-therapy/doctor-of-physical-therapy/"),
  eastCoastProgram("MA", "MGH Institute of Health Professions", "Boston", "Private", "$56,000/year", "https://www.mghihp.edu/academics/programs/doctor-physical-therapy"),
  eastCoastProgram("MA", "Northeastern University", "Boston", "Private", "$58,000/year", "https://bouve.northeastern.edu/physical-therapy/programs/doctor-of-physical-therapy/"),
  eastCoastProgram("MA", "Simmons University", "Boston", "Private", "$52,000/year", "https://www.simmons.edu/graduate/academic-programs/graduate-and-certificate-programs/doctor-physical-therapy"),
  eastCoastProgram("MA", "Springfield College", "Springfield", "Private", "$42,000/year", "https://springfield.edu/programs/doctor-of-physical-therapy"),
  eastCoastProgram("MA", "UMass Lowell", "Lowell", "Public", "$19,000/year in-state", "https://www.uml.edu/health-sciences/physical-therapy/dpt/"),
  eastCoastProgram("RI", "University of Rhode Island", "Kingston", "Public", "$18,500/year in-state", "https://web.uri.edu/physical-therapy/"),
  eastCoastProgram("CT", "University of Connecticut", "Storrs", "Public", "$19,500/year in-state", "https://physicaltherapy.cahnr.uconn.edu/"),
  eastCoastProgram("CT", "Quinnipiac University", "Hamden", "Private", "$49,000/year", "https://www.qu.edu/schools/health-sciences/programs/dual-degree/doctor-of-physical-therapy/"),
  eastCoastProgram("CT", "Sacred Heart University", "Fairfield", "Private", "$45,000/year", "https://www.sacredheart.edu/majors--programs/physical-therapy---dpt/"),
  eastCoastProgram("CT", "University of Hartford", "West Hartford", "Private", "$42,000/year", "https://www.hartford.edu/academics/schools-colleges/health-education-nursing-and-health-professions/academics/rehabilitation-sciences/doctor-physical-therapy.aspx"),
  eastCoastProgram("NY", "Columbia University", "New York", "Private", "$62,000/year", "https://www.vagelos.columbia.edu/education/academic-programs/programs-physical-therapy/doctor-physical-therapy"),
  eastCoastProgram("NY", "New York University", "New York", "Private", "$61,000/year", "https://steinhardt.nyu.edu/degree/dpt-physical-therapy"),
  eastCoastProgram("NY", "Stony Brook University", "Stony Brook", "Public", "$17,000/year in-state", "https://healthprofessions.stonybrookmedicine.edu/programs/pt"),
  eastCoastProgram("NY", "Hunter College", "New York", "Public", "$16,000/year in-state", "https://www.hunter.cuny.edu/pt"),
  eastCoastProgram("NY", "SUNY Upstate Medical University", "Syracuse", "Public", "$18,000/year in-state", "https://www.upstate.edu/chp/programs/pt/"),
  eastCoastProgram("NY", "Touro University", "New York", "Private", "$43,000/year", "https://shs.touro.edu/programs/doctor-of-physical-therapy/"),
  eastCoastProgram("NY", "Russell Sage College", "Troy", "Private", "$36,000/year", "https://www.sage.edu/academics/master-of-physical-therapy/dpt-accreditation/"),
  eastCoastProgram("NJ", "Rutgers University", "Newark / Camden", "Public", "$21,500/year in-state", "https://shp.rutgers.edu/rehabilitation-movement-sciences/doctor-of-physical-therapy/"),
  eastCoastProgram("NJ", "Seton Hall University", "Nutley", "Private", "$48,000/year", "https://www.shu.edu/physical-therapy/index.html"),
  eastCoastProgram("NJ", "Stockton University", "Galloway", "Public", "$18,000/year in-state", "https://stockton.edu/health-sciences/physical-therapy.html"),
  eastCoastProgram("PA", "University of Pittsburgh", "Pittsburgh", "Public", "$24,000/year in-state", "https://www.shrs.pitt.edu/dpt"),
  eastCoastProgram("PA", "Temple University", "Philadelphia", "Public", "$22,000/year in-state", "https://cph.temple.edu/academics/areas-study/physical-therapy-dpt"),
  eastCoastProgram("PA", "Thomas Jefferson University", "Philadelphia", "Private", "$45,000/year", "https://www.jefferson.edu/academics/colleges-schools-institutes/rehabilitation-sciences/departments/physical-therapy/degrees-programs/doctor-physical-therapy.html"),
  eastCoastProgram("PA", "Drexel University", "Philadelphia", "Private", "$48,000/year", "https://drexel.edu/cnhp/academics/graduate/physical-therapy/doctor-physical-therapy/"),
  eastCoastProgram("PA", "Arcadia University", "Glenside", "Private", "$45,000/year", "https://www.arcadia.edu/academics/programs/physical-therapy-dpt/"),
  eastCoastProgram("PA", "Duquesne University", "Pittsburgh", "Private", "$43,000/year", "https://www.duq.edu/academics/colleges-and-schools/health-sciences/academic-programs/physical-therapy/doctor-of-physical-therapy.php"),
  eastCoastProgram("PA", "Gannon University", "Erie", "Private", "$39,000/year", "https://www.gannon.edu/academic-offerings/health-professions-and-sciences/graduate/physical-therapy-dpt/"),
  eastCoastProgram("DE", "University of Delaware", "Newark", "Public", "$17,500/year in-state", "https://www.udel.edu/academics/colleges/chs/departments/pt/graduate-programs/dpt/"),
  eastCoastProgram("MD", "University of Maryland Eastern Shore", "Princess Anne", "Public", "$12,500/year in-state", "https://wwwcp.umes.edu/pt/"),
  eastCoastProgram("MD", "University of Maryland, Baltimore", "Baltimore", "Public", "$18,500/year in-state", "https://www.pharmacy.umaryland.edu/academics/physical-therapy/"),
  eastCoastProgram("MD", "Notre Dame of Maryland University", "Baltimore", "Private", "$39,000/year", "https://www.ndm.edu/graduate-professional-studies/academics/programs/doctor-physical-therapy"),
  eastCoastProgram("DC", "George Washington University", "Washington", "Private", "$50,000/year", "https://physicaltherapy.smhs.gwu.edu/"),
  eastCoastProgram("VA", "Virginia Commonwealth University", "Richmond", "Public", "$20,500/year in-state", "https://pt.chp.vcu.edu/"),
  eastCoastProgram("VA", "Old Dominion University", "Norfolk", "Public", "$16,500/year in-state", "https://www.odu.edu/physical-therapy"),
  eastCoastProgram("VA", "Shenandoah University", "Winchester", "Private", "$39,000/year", "https://www.su.edu/physical-therapy/"),
  eastCoastProgram("VA", "Mary Baldwin University", "Fishersville", "Private", "$37,000/year", "https://go.marybaldwin.edu/health-sciences/doctor-of-physical-therapy/"),
  eastCoastProgram("VA", "Marymount University", "Arlington", "Private", "$42,000/year", "https://marymount.edu/academics/college-of-health-and-education/school-of-health-sciences/physical-therapy-dpt/"),
  eastCoastProgram("SC", "Medical University of South Carolina", "Charleston", "Public", "$18,000/year in-state", "https://chp.musc.edu/academics/physical-therapy/doctor-of-physical-therapy-programs/residential-dpt/admissions"),
  eastCoastProgram("SC", "University of South Carolina", "Columbia", "Public", "$17,500/year in-state", "https://sc.edu/study/colleges_schools/public_health/study/areas_of_study/physical_therapy/"),
  eastCoastProgram("SC", "Anderson University", "Anderson", "Private", "$38,000/year", "https://andersonuniversity.edu/academics/doctor-of-physical-therapy/"),
  eastCoastProgram("GA", "Emory University", "Atlanta", "Private", "$49,000/year", "https://med.emory.edu/departments/rehabilitation-medicine/education/doctor-of-physical-therapy/index.html"),
  eastCoastProgram("GA", "Georgia State University", "Atlanta", "Public", "$11,500/year in-state", "https://lewis.gsu.edu/physical-therapy/"),
  eastCoastProgram("GA", "Georgia Southern University", "Savannah", "Public", "$9,500/year in-state", "https://www.georgiasouthern.edu/degrees/doctor-of-physical-therapy-dpt/"),
  eastCoastProgram("GA", "Augusta University", "Augusta", "Public", "$10,500/year in-state", "https://www.augusta.edu/alliedhealth/pt/"),
  eastCoastProgram("GA", "Brenau University", "Gainesville", "Private", "$37,000/year", "https://www.brenau.edu/program/physical-therapy-dpt/"),
  eastCoastProgram("FL", "University of Florida", "Gainesville", "Public", "$18,000/year in-state", "https://pt.phhp.ufl.edu/"),
  eastCoastProgram("FL", "Florida International University", "Miami", "Public", "$12,500/year in-state", "https://cnhs.fiu.edu/academics/physical-therapy/"),
  eastCoastProgram("FL", "University of Central Florida", "Orlando", "Public", "$16,000/year in-state", "https://healthprofessions.ucf.edu/physicaltherapy/"),
  eastCoastProgram("FL", "University of South Florida", "Tampa", "Public", "$17,000/year in-state", "https://health.usf.edu/medicine/dpt"),
  eastCoastProgram("FL", "Florida Gulf Coast University", "Fort Myers", "Public", "$14,000/year in-state", "https://www.fgcu.edu/mariebcollege/rehabilitationsciences/dpt"),
  eastCoastProgram("FL", "Florida A&M University", "Tallahassee", "Public", "$9,500/year in-state", "https://www.famu.edu/academics/colleges-and-schools/school-of-allied-health-sciences/division-of-health-care-management/physical-therapy.php"),
  eastCoastProgram("FL", "Nova Southeastern University", "Fort Lauderdale", "Private", "$45,000/year", "https://healthsciences.nova.edu/pt/"),
  eastCoastProgram("FL", "University of St. Augustine for Health Sciences", "St. Augustine / Miami", "Private", "$43,000/year", "https://www.usa.edu/college-of-rehabilitative-sciences/doctor-physical-therapy/"),
);

const captePrograms = window.CAPTE_PROGRAMS || [];
const detailedPrograms = programs;
programs = [
  ...detailedPrograms,
  ...captePrograms.filter((capteProgram) => {
    return !detailedPrograms.some((program) => {
      return (
        program.state === capteProgram.state &&
        program.name.toLowerCase() === capteProgram.name.toLowerCase()
      );
    });
  }),
];

const stateMap = document.querySelector("#state-map");
const stateSelect = document.querySelector("#state");
const list = document.querySelector("#program-list");
const emptyState = document.querySelector("#empty-state");
const stateLabel = document.querySelector("#selected-state-label");
const rowTemplate = document.querySelector("#program-row");
const filters = document.querySelectorAll(".filter");
const schoolSearch = document.querySelector("#school-search");

let activeState = "NC";
let activeFilter = "all";
let searchTerm = "";

function getStateName(code) {
  return stateByCode[code]?.name ?? code;
}

function hasPrograms(code) {
  return programs.some((program) => program.state === code);
}

async function renderStateControls() {
  stateSelect.replaceChildren();
  stateMap.replaceChildren();

  states.forEach(([code, name]) => {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = name;
    stateSelect.append(option);
  });

  const loading = document.createElement("p");
  loading.className = "map-loading";
  loading.textContent = "Loading state borders...";
  stateMap.append(loading);

  try {
    const us = await d3.json("https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json");
    const stateFeatures = topojson
      .feature(us, us.objects.states)
      .features.filter((feature) => codeByFips[String(feature.id).padStart(2, "0")]);
    const stateMesh = topojson.mesh(us, us.objects.states, (a, b) => a !== b);
    const nationMesh = topojson.mesh(us, us.objects.nation);

    stateMap.replaceChildren();

    const width = 1220;
    const height = 720;
    const projection = d3.geoAlbersUsa().fitSize([width - 48, height - 34], {
      type: "FeatureCollection",
      features: stateFeatures,
    });
    const path = d3.geoPath(projection);
    const svg = d3
      .select(stateMap)
      .append("svg")
      .attr("class", "usa-map")
      .attr("viewBox", `0 0 ${width} ${height}`)
      .attr("role", "img")
      .attr("aria-label", "Clickable map of the United States");

    svg
      .append("path")
      .datum(nationMesh)
      .attr("class", "map-outline map-outline--glow")
      .attr("d", path);

    svg
      .append("path")
      .datum(nationMesh)
      .attr("class", "map-outline")
      .attr("d", path);

    svg
      .append("g")
      .attr("class", "states-layer")
      .selectAll("path")
      .data(stateFeatures)
      .join("path")
      .attr("class", (feature) => {
        const code = codeByFips[String(feature.id).padStart(2, "0")];
        return `state-shape${hasPrograms(code) ? " has-programs" : ""}`;
      })
      .attr("d", path)
      .attr("data-state", (feature) => codeByFips[String(feature.id).padStart(2, "0")])
      .attr("tabindex", 0)
      .attr("role", "button")
      .attr("aria-label", (feature) => getStateName(codeByFips[String(feature.id).padStart(2, "0")]))
      .on("click", (_event, feature) => {
        selectState(codeByFips[String(feature.id).padStart(2, "0")]);
      })
      .on("keydown", (event, feature) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectState(codeByFips[String(feature.id).padStart(2, "0")]);
        }
      });

    svg.append("path").datum(stateMesh).attr("class", "state-boundaries").attr("d", path);

    svg
      .append("g")
      .attr("class", "labels-layer")
      .selectAll("text")
      .data(stateFeatures)
      .join("text")
      .attr("class", "state-label")
      .attr("data-state-label", (feature) => codeByFips[String(feature.id).padStart(2, "0")])
      .attr("x", (feature) => {
        const code = codeByFips[String(feature.id).padStart(2, "0")];
        const [x] = path.centroid(feature);
        return x + (labelOffsets[code]?.[0] ?? 0);
      })
      .attr("y", (feature) => {
        const code = codeByFips[String(feature.id).padStart(2, "0")];
        const [, y] = path.centroid(feature);
        return y + (labelOffsets[code]?.[1] ?? 0);
      })
      .text((feature) => codeByFips[String(feature.id).padStart(2, "0")]);

    renderPrograms();
  } catch {
    stateMap.replaceChildren();
    const error = document.createElement("p");
    error.className = "map-loading";
    error.textContent = "The map could not load. Check your internet connection and refresh.";
    stateMap.append(error);
  }
}

function renderPrograms() {
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const statePrograms = programs.filter((program) => program.state === activeState);
  const visiblePrograms = statePrograms.filter((program) => {
    const matchesFilter = activeFilter === "all" || program.type === activeFilter;
    const matchesSearch =
      normalizedSearch.length === 0 ||
      program.name.toLowerCase().includes(normalizedSearch) ||
      program.city.toLowerCase().includes(normalizedSearch);

    return matchesFilter && matchesSearch;
  });

  stateLabel.textContent = getStateName(activeState);
  stateSelect.value = activeState;
  list.replaceChildren();
  emptyState.hidden = visiblePrograms.length > 0;

  document.querySelectorAll(".state-shape").forEach((shape) => {
    shape.classList.toggle("is-active", shape.dataset.state === activeState);
  });
  document.querySelectorAll(".state-label").forEach((label) => {
    label.classList.toggle("is-active", label.dataset.stateLabel === activeState);
  });

  visiblePrograms.forEach((program) => {
    const row = rowTemplate.content.cloneNode(true);
    const toggle = row.querySelector(".program-toggle");
    const details = row.querySelector(".program-details");

    toggle.setAttribute("aria-expanded", "false");
    row.querySelector(".program-name").textContent = program.name;
    row.querySelector(".school-type").textContent = program.type;
    row.querySelector(".tuition").textContent = `Tuition: ${program.tuition}`;
    row.querySelector(".school-location").textContent = `${program.city}, ${program.state}`;
    renderDetail(row.querySelector(".observation"), program.observation);
    renderDetail(row.querySelector(".prerequisites"), program.prerequisites);
    renderDetail(row.querySelector(".application"), program.application);
    row.querySelector(".source-link").href = program.url;

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      details.hidden = isOpen;
    });

    list.append(row);
  });
}

function renderDetail(container, value) {
  container.replaceChildren();
  const items = normalizeDetailItems(value);

  if (items.length > 1) {
    const list = document.createElement("ul");
    list.className = "detail-list";
    items.forEach((item) => {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      list.append(listItem);
    });
    container.append(list);
    return;
  }

  container.textContent = items[0] || "";
}

function normalizeDetailItems(value) {
  if (Array.isArray(value)) {
    return value;
  }

  if (!value) {
    return [];
  }

  const text = String(value).trim();

  if (text.startsWith("Bachelor's degree plus ")) {
    const courses = text
      .replace("Bachelor's degree plus ", "")
      .replace(/\.$/, "")
      .split(/,\s*|\s+and\s+/)
      .map((item) => item.trim())
      .filter(Boolean);

    return ["Bachelor's degree", ...courses];
  }

  if (text.startsWith("Pre-2025 demo record.")) {
    return text
      .split(/Pre-2025 demo record\.\s*/)
      .filter(Boolean)
      .flatMap((item, index) => (index === 0 ? [item] : [`Pre-2025 demo record. ${item}`]));
  }

  if (text.includes(";")) {
    return text
      .split(";")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [text];
}

function selectState(code) {
  activeState = code;
  activeFilter = "all";
  searchTerm = "";
  schoolSearch.value = "";
  filters.forEach((filter) => {
    filter.classList.toggle("is-active", filter.dataset.filter === "all");
  });
  renderPrograms();
  document.querySelector("#programs").scrollIntoView({ behavior: "smooth", block: "start" });
}

stateSelect.addEventListener("change", (event) => {
  selectState(event.target.value);
});

schoolSearch.addEventListener("input", (event) => {
  searchTerm = event.target.value;
  renderPrograms();
});

filters.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach((filter) => filter.classList.remove("is-active"));
    button.classList.add("is-active");
    renderPrograms();
  });
});

renderStateControls();
renderPrograms();
