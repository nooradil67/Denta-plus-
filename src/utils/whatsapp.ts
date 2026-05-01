export function getWhatsAppLink(serviceName?: string): string {
  const phoneNumber = "+923158229738";
  
  let message = "Salam, mujhe dental appointment book karni hai";
  if (serviceName) {
    message += ` for ${serviceName}.`;
  } else {
    message += ".";
  }

  // URL encode the message
  const encodedMessage = encodeURIComponent(message);
  
  return `https://wa.me/${phoneNumber.replace('+', '')}?text=${encodedMessage}`;
}

export function openWhatsApp(serviceName?: string) {
  window.open(getWhatsAppLink(serviceName), "_blank");
}
