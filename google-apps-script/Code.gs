
const ADMIN_EMAIL = "dittopetcare@gmail.com";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || "{}");

    // Contact form submission
    if (data.type === "contact") {
      return handleContact(data);
    }

    // Product order submission
    if (data.type === "order") {
      return handleOrder(data.order);
    }

    // Existing appointment booking submission
    return handleBooking(data);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: error.message
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// PRODUCT ORDER
function handleOrder(order) {
  if (!order || !order.customer || !Array.isArray(order.items) || !order.items.length) {
    throw new Error("Order information is incomplete.");
  }

  const customer = order.customer;
  const requiredFields = [
    "customer_name",
    "phone",
    "email",
    "address",
    "city",
    "pincode"
  ];

  requiredFields.forEach(function (field) {
    if (!customer[field] || !String(customer[field]).trim()) {
      throw new Error("Missing customer field: " + field);
    }
  });

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(customer.email).trim())) {
    throw new Error("Invalid customer email.");
  }

  const orderId = String(order.orderId || "Not available");
  const customerName = String(customer.customer_name);
  const total = Number(order.total_amount || 0);
  const supportPhone = "+91 xxxxxxxxxx";

  function formatPrice(value) {
    return "Rs. " + Number(value || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2
    });
  }

  const productRows = order.items.map(function (item) {
    const quantity = Number(item.quantity || 1);
    const color = item.color
      ? "<br><small>Colour: " + escapeHtml(item.color) + "</small>"
      : "";

    return "<tr>" +
      "<td style='padding:10px;border-bottom:1px solid #e5eee9'>" +
        escapeHtml(item.name || "Pet Product") + color +
      "</td>" +
      "<td style='padding:10px;text-align:center;border-bottom:1px solid #e5eee9'>" +
        quantity +
      "</td>" +
      "<td style='padding:10px;text-align:right;border-bottom:1px solid #e5eee9'>" +
        formatPrice(Number(item.unit_price || 0) * quantity) +
      "</td>" +
    "</tr>";
  }).join("");

  const productText = order.items.map(function (item) {
    const quantity = Number(item.quantity || 1);
    return String(item.name || "Pet Product") +
      (item.color ? " - Colour: " + item.color : "") +
      " | Qty: " + quantity +
      " | " + formatPrice(Number(item.unit_price || 0) * quantity);
  }).join("\n");

  const address = [
    customer.address,
    customer.city,
    customer.pincode
  ].join(", ");

  const productTable =
    "<table style='width:100%;border-collapse:collapse;background:white'>" +
      "<thead><tr style='background:#EAF3EF'>" +
        "<th style='padding:10px;text-align:left'>Product</th>" +
        "<th style='padding:10px'>Qty</th>" +
        "<th style='padding:10px;text-align:right'>Amount</th>" +
      "</tr></thead><tbody>" + productRows + "</tbody>" +
    "</table>";

  const adminHtml =
    "<div style='font-family:Arial,sans-serif;color:#244B49;max-width:650px;margin:auto'>" +
      "<div style='background:#287C78;padding:22px;text-align:center;color:white'>" +
        "<h2 style='margin:0'>DittoPetCare</h2><p>New order placed</p>" +
      "</div><div style='padding:22px;background:#FAF7EE'>" +
        "<h2>New Order Received</h2>" +
        "<p><strong>Order ID:</strong> " + escapeHtml(orderId) + "</p>" +
        "<h3>Customer Details</h3>" +
        "<p><strong>Name:</strong> " + escapeHtml(customerName) + "<br>" +
        "<strong>Phone:</strong> " + escapeHtml(customer.phone) + "<br>" +
        "<strong>Email:</strong> " + escapeHtml(customer.email) + "<br>" +
        "<strong>Address:</strong> " + escapeHtml(address) + "</p>" +
        "<h3>Product Details</h3>" + productTable +
        "<h3 style='text-align:right'>Total: " + formatPrice(total) + "</h3>" +
      "</div></div>";

  const customerHtml =
    "<div style='font-family:Arial,sans-serif;color:#244B49;max-width:650px;margin:auto'>" +
      "<div style='background:#287C78;padding:22px;text-align:center;color:white'>" +
        "<h2 style='margin:0'>DittoPetCare</h2><p>Order confirmation</p>" +
      "</div><div style='padding:22px;background:#FAF7EE'>" +
        "<h2 style='color:#287C78'>Thank you for your order, " +
          escapeHtml(customerName) + "!</h2>" +
        "<p>We have received your order successfully.</p>" +
        "<p><strong>Order ID:</strong> " + escapeHtml(orderId) + "</p>" +
        "<h3>Order Summary</h3>" + productTable +
        "<h3 style='text-align:right'>Total: " + formatPrice(total) + "</h3>" +
        "<h3>Delivery Details</h3>" +
        "<p><strong>Name:</strong> " + escapeHtml(customerName) + "<br>" +
        "<strong>Phone:</strong> " + escapeHtml(customer.phone) + "<br>" +
        "<strong>Email:</strong> " + escapeHtml(customer.email) + "<br>" +
        "<strong>Address:</strong> " + escapeHtml(address) + "</p>" +
        "<div style='background:#EAF3EF;padding:15px;border-radius:8px'>" +
          "<strong>What's next?</strong>" +
          "<p>Our team will deliver your order shortly. Payment will be collected through Cash on Delivery (COD).</p>" +
          "<p style='margin-bottom:0'>For any queries, contact our team at " +
            escapeHtml(supportPhone) + ".</p>" +
        "</div>" +
        "<p>Thank you for choosing DittoPetCare!</p>" +
      "</div></div>";

  const adminText =
    "New Order Placed\n\nOrder ID: " + orderId +
    "\n\nCustomer Details\nName: " + customerName +
    "\nPhone: " + customer.phone +
    "\nEmail: " + customer.email +
    "\nAddress: " + address +
    "\n\nProduct Details\n" + productText +
    "\n\nTotal: " + formatPrice(total);

  const customerText =
    "Thank you for your order, " + customerName + "!\n\n" +
    "Order ID: " + orderId + "\n\nOrder Summary\n" + productText +
    "\n\nTotal: " + formatPrice(total) +
    "\n\nDelivery Details\n" + address +
    "\n\nOur team will deliver your order shortly. Payment will be collected through Cash on Delivery (COD)." +
    "\nFor any queries, contact our team at " + supportPhone + ".";

  MailApp.sendEmail({
    to: ADMIN_EMAIL,
    subject: "New Order Placed - " + orderId,
    body: adminText,
    htmlBody: adminHtml,
    replyTo: customer.email,
    name: "DittoPetCare"
  });

  MailApp.sendEmail({
    to: customer.email,
    subject: "Your DittoPetCare Order - " + orderId,
    body: customerText,
    htmlBody: customerHtml,
    replyTo: ADMIN_EMAIL,
    name: "DittoPetCare"
  });

  return ContentService
    .createTextOutput(JSON.stringify({
      success: true,
      message: "Order emails sent successfully"
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

// CONTACT FORM
function handleContact(data) {
  const requiredFields = [
    "name",
    "email",
    "phone",
    "subject",
    "message"
  ];

  requiredFields.forEach(function (field) {
    if (!data[field] || !String(data[field]).trim()) {
      throw new Error(field + " is required");
    }
  });

  const name = String(data.name).trim();
  const email = String(data.email).trim();
  const phone = String(data.phone).trim();
  const subject = String(data.subject).trim();
  const message = String(data.message).trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    throw new Error("Invalid email address");
  }

  const emailSubject = "New Contact Message - DittoPetCare";

  const emailBody =
    "A new contact form message has been received.\n\n" +
    "CUSTOMER INFORMATION\n" +
    "------------------------------\n" +
    "Name: " + name + "\n" +
    "Email: " + email + "\n" +
    "Phone: " + phone + "\n" +
    "Subject: " + subject + "\n\n" +
    "MESSAGE\n" +
    "------------------------------\n" +
    message + "\n\n" +
    "Submitted At: " +
    (data.submittedAt || new Date().toLocaleString());

  MailApp.sendEmail({
    to: ADMIN_EMAIL,
    subject: emailSubject,
    body: emailBody,
    replyTo: email,
    name: "DittoPetCare"
  });

  return ContentService
    .createTextOutput(JSON.stringify({
      success: true,
      message: "Contact message sent successfully"
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

// APPOINTMENT BOOKING FORM
function handleBooking(data) {
  const requiredFields = [
    "ownerName",
    "phone",
    "email",
    "petName",
    "petType",
    "service",
    "date",
    "message"
  ];

  requiredFields.forEach(function (field) {
    if (!data[field] || !String(data[field]).trim()) {
      throw new Error(field + " is required");
    }
  });

  const emailSubject = "New Appointment Booking - DittoPetCare";

  const emailBody =
    "A new appointment booking has been received.\n\n" +
    "OWNER INFORMATION\n" +
    "------------------------------\n" +
    "Owner Name: " + data.ownerName + "\n" +
    "Phone: " + data.phone + "\n" +
    "Email: " + data.email + "\n\n" +
    "PET INFORMATION\n" +
    "------------------------------\n" +
    "Pet Name: " + data.petName + "\n" +
    "Pet Type: " + data.petType + "\n\n" +
    "APPOINTMENT DETAILS\n" +
    "------------------------------\n" +
    "Service: " + data.service + "\n" +
    "Preferred Date: " + data.date + "\n\n" +
    "Additional Message:\n" + data.message + "\n\n" +
    "Submitted At: " +
    (data.bookingDate || new Date().toLocaleString());

  MailApp.sendEmail({
    to: ADMIN_EMAIL,
    subject: emailSubject,
    body: emailBody,
    replyTo: data.email,
    name: "DittoPetCare"
  });

  return ContentService
    .createTextOutput(JSON.stringify({
      success: true,
      message: "Booking email sent successfully"
    }))
    .setMimeType(ContentService.MimeType.JSON);
}
