/**
 * U.S. AutoForce ships tires to the lower 48 states and DC, never to PO boxes
 * or military mail.
 * TireWeb's checkout can't limit either one, so this adjusts its address form
 * each time TireWeb draws it.
 */
const NOT_DELIVERED = ["AK", "HI"];

// Alaska is 995 to 999, Hawaii is 967 and 968.
const NOT_DELIVERED_ZIP = /^\s*(?:99[5-9]|96[78])/;

// APO, FPO and DPO mail uses 090 to 099, 340 and 962 to 966.
const MILITARY_ZIP = /^\s*(?:09\d|340|96[2-6])/;
const MILITARY_MESSAGE = "We can't deliver tires to APO, FPO or DPO addresses.";

const PO_BOX = /\bp(?:ost)?[\s.-]*o(?:ffice)?[\s.-]*(?:box\b|box\s*#?\s*\d|b[\s.-]*#?\s*\d)/i;

export function streetProblem(line: string): string {
  if (line && !line.trim()) return "Please enter a street address.";
  if (PO_BOX.test(line)) return "We can't deliver tires to a PO box. Please enter a street address.";
  return "";
}

export function zipProblem(zip: string): string {
  if (zip && !/^\s*\d{5}(?:-?\d{4})?\s*$/.test(zip)) return "Please enter a 5-digit ZIP code.";
  if (NOT_DELIVERED_ZIP.test(zip)) return "We can't deliver tires to Alaska or Hawaii.";
  if (MILITARY_ZIP.test(zip)) return MILITARY_MESSAGE;
  return "";
}

export function cityProblem(city: string): string {
  return /^\s*[AFD]\.?P\.?O\.?(?:\s|$)/i.test(city) ? MILITARY_MESSAGE : "";
}

function watch(input: HTMLInputElement | null, problem: (value: string) => string): void {
  if (!input || input.dataset.deliveryCheck) return;
  input.dataset.deliveryCheck = "on";

  const check = () => input.setCustomValidity(problem(input.value));
  input.addEventListener("input", check);
  input.addEventListener("change", check);
  check();
}

export function limitTireDelivery(container: HTMLElement): void {
  container
    .querySelectorAll<HTMLOptionElement>('select[name="contact-state"] option')
    .forEach((option) => {
      if (NOT_DELIVERED.includes(option.value)) option.remove();
    });

  const field = (name: string) =>
    container.querySelector<HTMLInputElement>(`input[name="contact-${name}"]`);

  const street = field("address1");
  if (street && !street.required) street.required = true;

  watch(street, streetProblem);
  watch(field("address2"), (line) => (line.trim() ? streetProblem(line) : ""));
  watch(field("city"), cityProblem);
  watch(field("postcode"), zipProblem);
}
