/**
 * U.S. AutoForce ships tires to the lower 48 states and DC, never to PO boxes.
 * TireWeb's checkout can't limit either one, so this adjusts its address form
 * each time TireWeb draws it.
 */
const NOT_DELIVERED = ["AK", "HI"];

const PO_BOX = /\bp(?:ost)?[\s.]*o(?:ffice)?[\s.]*(?:box\b|box\s*#?\s*\d|b[\s.]*#?\s*\d)/i;

const PO_BOX_MESSAGE = "We can't deliver tires to a PO box. Please enter a street address.";

export function isPoBox(line: string): boolean {
  return PO_BOX.test(line);
}

export function limitTireDelivery(container: HTMLElement): void {
  container
    .querySelectorAll<HTMLOptionElement>('select[name="contact-state"] option')
    .forEach((option) => {
      if (NOT_DELIVERED.includes(option.value)) option.remove();
    });

  const street = container.querySelector<HTMLInputElement>('input[name="contact-address1"]');
  if (street && !street.required) street.required = true;

  container
    .querySelectorAll<HTMLInputElement>(
      'input[name="contact-address1"], input[name="contact-address2"]',
    )
    .forEach((input) => {
      if (input.dataset.poBoxCheck) return;
      input.dataset.poBoxCheck = "on";

      const check = () => input.setCustomValidity(isPoBox(input.value) ? PO_BOX_MESSAGE : "");
      input.addEventListener("input", check);
      input.addEventListener("change", check);
      check();
    });
}
