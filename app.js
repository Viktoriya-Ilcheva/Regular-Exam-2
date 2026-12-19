const translations = {
  bg: {
    language: "Език",
    currency: "Валута",
    campaignStart: "Начало на кампанията",
    campaignEnd: "Край на кампанията",
    revenue: "Желан оборот",
    orderValue: "Средна стойност на поръчка",
    eyebrow: "ПРОГНОЗА НА ПРОДАЖБИТЕ",
    title: "Калкулатор за клиенти",
    live: "Изчисления в реално време",
    overview: "ОБЩ ПРЕГЛЕД",
    funnelTitle: "Необходима фуния",
    prospects: "Контакти",
    leads: "Потенциални клиенти",
    customers: "Клиенти",
    conversion: "КОНВЕРСИЯ",
    ratesTitle: "Процент на отговорите",
    leadResponse: "Процент на отговор от потенциални клиенти",
    prospectResponse: "Процент на отговор от контакти",
    formulaNote: "Броят на клиентите, потенциалните клиенти и контактите се закръгля нагоре до цяло число.",
    invalidInput: "Въведете оборот, по-голям от 0, и средна стойност на поръчка, по-голяма от 0.",
    invalidDates: "Крайната дата трябва да е след началната дата.",
redesign-chart-layout
    monthsAxis: "Месеци",
    peopleUnit: "човека",
    monthLabel: "Месец"

    locale: "bg-BG",
    currencyNames: { EUR: "Евро", BGN: "Български лев", USD: "Щатски долар" }
main
  },
  en: {
    language: "Language",
    currency: "Currency",
    campaignStart: "Campaign start",
    campaignEnd: "Campaign end",
    revenue: "Target revenue",
    orderValue: "Average order value",
    eyebrow: "SALES FORECAST",
    title: "Customer calculator",
    live: "Live calculations",
    overview: "OVERVIEW",
    funnelTitle: "Required funnel",
    prospects: "Prospects",
    leads: "Leads",
    customers: "Customers",
    conversion: "CONVERSION",
    ratesTitle: "Response rates",
    leadResponse: "Lead response rate",
    prospectResponse: "Prospect response rate",
    formulaNote: "Required customers, leads, and prospects are rounded up to whole numbers.",
    invalidInput: "Enter a revenue greater than 0 and an average order value greater than 0.",
    invalidDates: "The end date must be after the start date.",
    redesign-chart-layout
    monthsAxis: "Months",
    peopleUnit: "people",
    monthLabel: "Month"

    locale: "en-US",
    currencyNames: { EUR: "Euro", BGN: "Bulgarian lev", USD: "US dollar" }
  },
  es: {
    language: "Idioma",
    currency: "Moneda",
    campaignStart: "Inicio de la campaña",
    campaignEnd: "Fin de la campaña",
    revenue: "Ingresos objetivo",
    orderValue: "Valor medio del pedido",
    eyebrow: "PREVISIÓN DE VENTAS",
    title: "Calculadora de clientes",
    live: "Cálculos en tiempo real",
    overview: "RESUMEN",
    funnelTitle: "Embudo necesario",
    prospects: "Contactos",
    leads: "Clientes potenciales",
    customers: "Clientes",
    conversion: "CONVERSIÓN",
    ratesTitle: "Tasas de respuesta",
    leadResponse: "Tasa de respuesta de clientes potenciales",
    prospectResponse: "Tasa de respuesta de contactos",
    formulaNote: "El número de clientes, clientes potenciales y contactos se redondea hacia arriba al entero más próximo.",
    invalidInput: "Introduzca unos ingresos superiores a 0 y un valor medio del pedido superior a 0.",
    invalidDates: "La fecha de fin debe ser posterior a la fecha de inicio.",
    locale: "es-ES",
    currencyNames: { EUR: "Euro", BGN: "Lev búlgaro", USD: "Dólar estadounidense" }
    main
  }
};

const elements = {
  language: document.querySelector("#language"),
  currency: document.querySelector("#currency"),
  start: document.querySelector("#campaign-start"),
  end: document.querySelector("#campaign-end"),
  startText: document.querySelector("#campaign-start-text"),
  endText: document.querySelector("#campaign-end-text"),
  revenue: document.querySelector("#revenue"),
  orderValue: document.querySelector("#order-value"),
  leadRate: document.querySelector("#lead-rate"),
  prospectRate: document.querySelector("#prospect-rate"),
  validation: document.querySelector("#validation-message")
};

const currencySymbols = { EUR: "€", USD: "$" };

function setDefaultDates() {
  const start = new Date(2026, 4, 8);
  const end = new Date(2026, 10, 4);
  elements.start.value = formatDateInput(start);
  elements.end.value = formatDateInput(end);
}

function formatDateInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const monthAbbreviations = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  bg: ["яну", "фев", "мар", "апр", "май", "юни", "юли", "авг", "сеп", "окт", "ное", "дек"]
};

function formatDateDisplay(dateString) {
  if (!dateString) return "";
  const date = new Date(`${dateString}T12:00:00`);
  const day = String(date.getDate()).padStart(2, "0");
  const month = monthAbbreviations[elements.language.value][date.getMonth()];
  const monthCapitalized = month.charAt(0).toUpperCase() + month.slice(1);
  const year = date.getFullYear();
  return `${day}-${monthCapitalized}-${year}`;
}

function updateDateDisplays() {
  elements.startText.value = formatDateDisplay(elements.start.value);
  elements.endText.value = formatDateDisplay(elements.end.value);
}

function formatNumber(value) {
  return new Intl.NumberFormat(translations[elements.language.value].locale).format(value);
}

function updateCurrencyOptions() {
  const language = translations[elements.language.value];
  document.querySelectorAll("#currency option").forEach((option) => {
    const symbol = currencySymbols[option.value];
    option.textContent = `${symbol} ${language.currencyNames[option.value]}`;
  });
  elements.currency.setAttribute("aria-label", language.currency);
}

function setLanguage() {
  const language = elements.language.value;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = translations[language][element.dataset.i18n];
  });
  updateCurrencyOptions();
  calculate();
}

function updateCurrency() {
  const symbol = currencySymbols[elements.currency.value];
  document.querySelectorAll(".currency-prefix").forEach((element) => {
    element.textContent = symbol;
  });
  calculate();
}

function updateRangeBackground(input) {
  const min = Number(input.min);
  const max = Number(input.max);
  const percentage = ((Number(input.value) - min) / (max - min)) * 100;
  input.style.background = `linear-gradient(to right, #b4c0d0 0%, #b4c0d0 ${percentage}%, #485669 ${percentage}%, #485669 100%)`;
}

function showValidation(message) {
  elements.validation.textContent = message;
  elements.validation.hidden = !message;
}

function updateMetric(id, count, share) {
  document.querySelector(`#${id}-count`).textContent = formatNumber(count);
  document.querySelector(`#${id}-share`).textContent = `${formatNumber(share)}%`;
}

function monthsBetween(startDate, endDate) {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  return Math.max(1, months);
}

const CHART_AXIS_MAX = 120;
const CHART_AXIS_STEP = 20;

function renderMonthlyChart(prospects, leads, customers, startDate, endDate) {
  const language = translations[elements.language.value];
  const monthsContainer = document.querySelector("#chart-months");
  const axisContainer = document.querySelector("#chart-x-axis");
  const monthCount = startDate && endDate ? monthsBetween(startDate, endDate) : 6;

  axisContainer.innerHTML = "";
  for (let tick = 0; tick <= CHART_AXIS_MAX; tick += CHART_AXIS_STEP) {
    const tickLabel = document.createElement("span");
    tickLabel.textContent = `${formatNumber(tick)} ${language.peopleUnit}`;
    axisContainer.appendChild(tickLabel);
  }

  monthsContainer.innerHTML = "";
  for (let month = 1; month <= monthCount; month += 1) {
    const monthProspects = Math.round((prospects * month) / monthCount);
    const monthLeads = Math.round((leads * month) / monthCount);
    const monthCustomers = Math.round((customers * month) / monthCount);
    const barWidth = Math.min(100, (monthProspects / CHART_AXIS_MAX) * 100);
    const customersWidth = monthProspects === 0 ? 0 : (monthCustomers / monthProspects) * 100;
    const leadsWidth = monthProspects === 0 ? 0 : ((monthLeads - monthCustomers) / monthProspects) * 100;
    const prospectsWidth = Math.max(0, 100 - customersWidth - leadsWidth);

    const row = document.createElement("div");
    row.className = "chart-month-row";
    row.innerHTML = `
      <span class="month-number">${month}</span>
      <div class="month-track" tabindex="0">
        <div class="month-bar" style="width:${barWidth}%">
          <span class="segment segment-customers" style="width:${customersWidth}%"></span>
          <span class="segment segment-leads" style="width:${leadsWidth}%"></span>
          <span class="segment segment-prospects" style="width:${prospectsWidth}%"></span>
        </div>
        <div class="month-tooltip">
          ${language.monthLabel} #${month}<br>
          ${language.prospects}: <strong>${formatNumber(monthProspects)}</strong><br>
          ${language.leads}: <strong>${formatNumber(monthLeads)}</strong><br>
          ${language.customers}: <strong>${formatNumber(monthCustomers)}</strong>
        </div>
      </div>
    `;
    monthsContainer.appendChild(row);
  }
}

function calculate() {
  const revenue = Number(elements.revenue.value);
  const orderValue = Number(elements.orderValue.value);
  const startDate = elements.start.value;
  const endDate = elements.end.value;
  const language = translations[elements.language.value];
  const leadRate = Number(elements.leadRate.value);
  const prospectRate = Number(elements.prospectRate.value);

  document.querySelector("#lead-rate-value").textContent = `${leadRate}%`;
  document.querySelector("#prospect-rate-value").textContent = `${prospectRate}%`;
  updateRangeBackground(elements.leadRate);
  updateRangeBackground(elements.prospectRate);
  updateDateDisplays();

  if (!Number.isFinite(revenue) || !Number.isFinite(orderValue) || revenue <= 0 || orderValue <= 0) {
    showValidation(language.invalidInput);
    return;
  }
  if (startDate && endDate && endDate <= startDate) {
    showValidation(language.invalidDates);
    return;
  }

  showValidation("");

  const customers = Math.ceil(revenue / orderValue);
  const leads = Math.ceil(customers * 100 / leadRate);
  const prospects = Math.ceil(leads * 100 / prospectRate);
  const leadShare = Math.round((leads / prospects) * 100);
  const customerShare = Math.round((customers / prospects) * 100);

  updateMetric("prospects", prospects, 100);
  updateMetric("leads", leads, leadShare);
  updateMetric("customers", customers, customerShare);
  document.querySelector("#leads-progress").style.width = `${leadShare}%`;
  document.querySelector("#customers-progress").style.width = `${customerShare}%`;
  redesign-chart-layout
  renderMonthlyChart(prospects, leads, customers, startDate, endDate);

change-style
  renderMonthlyChart(prospects, leads, customers, startDate, endDate);

  const dateFormatter = new Intl.DateTimeFormat(translations[elements.language.value].locale);
 main
 main
  document.querySelector("#campaign-period").textContent = startDate && endDate
    ? `${dateFormatter.format(new Date(`${startDate}T12:00:00`))} — ${dateFormatter.format(new Date(`${endDate}T12:00:00`))}`
    : "—";
}

[
  elements.revenue,
  elements.orderValue,
  elements.start,
  elements.end,
  elements.leadRate,
  elements.prospectRate
].forEach((element) => element.addEventListener("input", calculate));

elements.language.addEventListener("change", setLanguage);
elements.currency.addEventListener("change", updateCurrency);
setDefaultDates();
updateCurrencyOptions();
calculate();
