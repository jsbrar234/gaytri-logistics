export const details = {
  warehousing: {
    heading: "Storage that follows your order schedule",
    intro:
      "A factory may deliver a full batch on Monday while your dealers collect smaller orders throughout the month. We organise the goods in Hisar so the next order is accessible and the remaining cartons stay together.",
    focus: "Planning your storage space",
    points: [
      [
        "Peak volume",
        "Plan for the largest delivery you expect to hold at once, including stock left over from the previous batch.",
      ],
      [
        "Product separation",
        "Identify similar products, sizes and variants with distinct item codes so they can be picked separately.",
      ],
      [
        "Access frequency",
        "Let us know which items leave every day and which stay until a scheduled release.",
      ],
    ],
    process: "From arrival to release",
    example: "How much space does your stock take?",
    context:
      "Use the outside dimensions of one packed carton. The estimate covers the goods themselves. Actual warehouse space also depends on pallets, access aisles and stacking restrictions.",
    faq: [
      [
        "Can I release stock in stages?",
        "Yes. Give us the item codes, quantities and collection details for each release. The remaining goods stay in storage until your next instruction.",
      ],
      [
        "What if my storage needs change each month?",
        "Share your usual and peak quantities along with the expected dates. We’ll check available space before you send additional stock.",
      ],
      [
        "Do you take goods with special storage requirements?",
        "Tell us about temperature, moisture or stacking restrictions before sending stock. We need to confirm suitability for the specific product.",
      ],
      [
        "How do I estimate the storage space I need?",
        "Measure the outside of a packed carton and count how many cartons you expect to store at peak stock levels. Include pallet dimensions and stacking limits if they apply.",
      ],
      [
        "What should I send before a stock delivery?",
        "Share the expected arrival date, supplier reference, item list and carton counts. We use these details to check the goods when they arrive.",
      ],
    ],
    related: ["inventory-management", "order-fulfilment"],
  },
  "inventory-management": {
    heading: "Know what’s available before you promise an order",
    intro:
      "The quantity on a shelf can include goods already committed to another dealer. We help reconcile physical stock with incoming receipts and dispatch records so you can plan the next allocation.",
    focus: "What the stock record tells you",
    points: [
      [
        "Product identity",
        "Use a separate item code for each size or variant. Agree whether the count is in pieces, cases or cartons.",
      ],
      [
        "Movement history",
        "Match each receipt and dispatch with a date, reference and quantity to explain changes in the balance.",
      ],
      [
        "Count differences",
        "Compare the recorded balance with a physical count and review any differences against recent movements.",
      ],
    ],
    process: "How we reconcile stock",
    example: "Read a stock balance",
    context:
      "This sample shows one item over a day. The 15 reserved cartons are still physically present but already set aside for an order.",
    columns: ["Stock movement", "Cartons"],
    rows: [
      ["Opening balance", "120"],
      ["Goods received", "+50"],
      ["Orders dispatched", "−65"],
      ["On hand", "105"],
      ["Reserved for collection", "−15"],
      ["Available for new orders", "90"],
    ],
    faq: [
      [
        "How often can we review stock?",
        "Agree a reporting schedule with us based on your order volume and replenishment dates. Tell us which products need more frequent checks.",
      ],
      [
        "How do you handle products sold in different pack sizes?",
        "We agree on the counting unit for each item and record the pack size separately. For example, one case of 12 units should never appear as 12 cases.",
      ],
      [
        "What happens when a count differs from the record?",
        "We check the item code and unit, recount the goods and compare recent receipts and dispatches before discussing any adjustment.",
      ],
      [
        "How do we agree on an opening balance?",
        "Send a dated stock list with item codes, pack sizes and quantities. We compare it with the physical count and review any differences with you.",
      ],
      [
        "How can I check why a stock balance changed?",
        "Share the item code and date range. We can compare the opening quantity with receipts and dispatches to trace the change.",
      ],
    ],
    related: ["warehousing", "billing-documentation"],
  },
  "order-fulfilment": {
    heading: "Prepare each dealer’s order separately",
    intro:
      "An order may include several products in nearly identical packaging. A clear picking list helps our team select the right variant, confirm quantities and keep each customer’s cartons together.",
    focus: "Three checks before packing",
    points: [
      [
        "Order version",
        "A unique order number and revision date help the team use the latest instructions.",
      ],
      [
        "Quantity and unit",
        "Specify whether the customer ordered individual pieces, inner packs or full cases.",
      ],
      [
        "Delivery identity",
        "Match the customer name, branch and delivery address to the package label.",
      ],
    ],
    process: "From order sheet to packed goods",
    example: "When an order is short",
    context:
      "In this example, one line is two cases short. The other items can be prepared while the buyer decides whether to wait or approve a partial shipment. A different size is never assumed to be a substitute.",
    columns: ["Sample order", "Requested", "Available"],
    rows: [
      ["Small packs", "12 cases", "12 cases"],
      ["Medium packs", "8 cases", "6 cases"],
      ["Large packs", "4 cases", "4 cases"],
    ],
    faq: [
      [
        "Can I change quantities after submitting an order?",
        "Send the revised order number and line quantities as soon as possible. We’ll confirm whether picking or loading has already started.",
      ],
      [
        "Can each outlet have its own packing instructions?",
        "Share a separate packing note and branch reference for each outlet, including any labels or carton limits.",
      ],
      [
        "Can several orders travel in one vehicle?",
        "Orders going in the same direction may be grouped for dispatch. Each destination still needs its own package count and delivery reference.",
      ],
      [
        "What details should a release order include?",
        "Include an order reference, dealer name, item codes, pack sizes and quantities. Specify whether each quantity refers to individual units or full cartons.",
      ],
      [
        "What happens if only part of an order is in stock?",
        "We confirm the available quantity with you. You decide whether to release that portion or wait until the remaining stock arrives.",
      ],
    ],
    related: ["distribution-dispatch", "billing-documentation"],
  },
  transportation: {
    heading: "Transport within your C&F arrangement",
    intro:
      "Our Hisar team coordinates transport for stock we manage on behalf of businesses. We plan recurring dispatches around dealer orders and stock availability.",
    focus: "Planning your distribution routes",
    points: [
      [
        "Dealer network",
        "Group branches by region and confirm each dealer’s receiving hours.",
      ],
      [
        "Typical volumes",
        "Review the usual carton count and packed weight for each route, including seasonal peaks.",
      ],
      [
        "Release schedule",
        "Agree on dispatch days and who can approve changes before stock leaves the warehouse.",
      ],
    ],
    process: "Coordinating recurring dispatches",
    example: "How a distribution schedule works",
    context:
      "A business may supply nearby dealers several times a week and group outstation orders on a fixed day. This example shows what we agree with each C&F client.",
    columns: ["Dispatch pattern", "Planning details"],
    rows: [
      ["Local replenishment", "Usual order cut-off and receiving hours"],
      ["Weekly dealer run", "Approved orders and stop sequence"],
      ["Seasonal increase", "Expected extra stock and dispatch days"],
    ],
    faq: [
      [
        "How do we add a new dealer?",
        "Share the branch address, receiving contact and expected order frequency. We’ll review how the new stop fits your dispatch schedule.",
      ],
      [
        "Can dispatch volumes vary?",
        "Yes. Share likely peaks in advance so we can review stock availability and transport requirements before your next release.",
      ],
      [
        "How do you choose a vehicle for a load?",
        "We review the packed dimensions, total weight and stacking restrictions. Access at the delivery point also affects which vehicle can reach the dealer.",
      ],
      [
        "What if a dealer has limited unloading space?",
        "Tell us about narrow entrances, vehicle size limits and unloading arrangements before pickup. We’ll review access with the transporter.",
      ],
      [
        "Can we request a specific delivery window?",
        "Share the preferred date, receiving hours and a contact number. We’ll check the route and vehicle availability before confirming a timing with you.",
      ],
    ],
    related: ["distribution-dispatch", "carrying-forwarding"],
  },
  "distribution-dispatch": {
    heading: "Keep deliveries organised across locations",
    intro:
      "When several dealers share a dispatch day, a total carton count is only part of the picture. We group orders by destination and agree which packages belong at each stop.",
    focus: "Building a dispatch schedule",
    points: [
      [
        "Dealer instructions",
        "Record the receiving contact, branch, delivery window and any restrictions for each location.",
      ],
      [
        "Order grouping",
        "Separate cartons by destination and mark each group with a reference the receiver can recognise.",
      ],
      [
        "Transport handover",
        "Match the packages assigned to the vehicle with the stop list before collection.",
      ],
    ],
    process: "From release instructions to collection",
    example: "A three-stop delivery run",
    context:
      "This illustrative dispatch sheet separates a 48-carton load into three drops. Each receiving team can check its own quantity without referring to the entire order.",
    columns: ["Stop", "Reference", "Cartons"],
    rows: [
      ["Hisar", "HS-01", "10"],
      ["Hansi", "HN-02", "16"],
      ["Bhiwani", "BH-03", "22"],
      ["Total load", "3 drops", "48"],
    ],
    faq: [
      [
        "Can different branches receive orders on different days?",
        "Yes. Include a requested date against each branch and identify orders that must travel together.",
      ],
      [
        "What if a dealer changes receiving hours?",
        "Send the revised window with the branch reference. We’ll check whether the stop order or collection time needs to change.",
      ],
      [
        "How do I identify a particular consignment?",
        "Keep the dispatch reference, destination and date. Together they identify the package group and the relevant transport record.",
      ],
      [
        "How do you plan the order of stops?",
        "We group approved orders by destination, then compare travel distances and receiving hours to plan which dealer to visit first.",
      ],
      [
        "What happens if a branch cannot receive its order?",
        "We check the next available receiving time with the branch and review options with the transporter. We discuss any extra cost with you before changing the plan.",
      ],
    ],
    related: ["transportation", "order-fulfilment"],
  },
  "billing-documentation": {
    heading: "Keep the paperwork with the right shipment",
    intro:
      "A single order can produce several invoices or leave in separate loads. We help your accounts and dispatch teams connect the documents to the goods that actually moved.",
    focus: "Documents we work with",
    points: [
      [
        "Order instructions",
        "The approved order identifies the buyer, requested products, quantities and delivery destination.",
      ],
      [
        "Invoice and packing list",
        "Compare billed items with packed quantities, taking account of pack sizes and separate deliveries.",
      ],
      [
        "Dispatch record",
        "Link the vehicle handover and package count to the shipment reference for later enquiries.",
      ],
    ],
    process: "How we organise the records",
    example: "Check a shipment file",
    context:
      "Use this preparation checklist before sharing a file with our team. It covers common matching checks. Your document requirements may differ by shipment.",
    checklist: [
      "Order and invoice references match",
      "Billing and delivery addresses are identified separately",
      "Item codes, quantities and units agree",
      "Packing list includes the final package count",
      "Dispatch reference is recorded against the correct invoice",
    ],
    faq: [
      [
        "What if the billing and delivery addresses differ?",
        "Provide both addresses clearly labelled, along with the correct branch contact. We’ll compare them with the dispatch instructions.",
      ],
      [
        "How should I reference a split delivery?",
        "Give each dispatch its own reference and retain the original order number on both records. List only the packages assigned to that movement.",
      ],
      [
        "What details help with a past invoice query?",
        "Send the invoice number, order reference, dispatch date and destination. Identify the specific product or quantity you want to check.",
      ],
      [
        "Which documents should go with each dealer order?",
        "Tell us which invoice, packing list and dealer references the receiving team expects. We agree on the document checklist before dispatch.",
      ],
      [
        "What if the carton count changes after paperwork is prepared?",
        "Send the revised count and order reference before collection. We compare the paperwork with the packed goods and flag any documents that need correction.",
      ],
    ],
    related: ["inventory-management", "distribution-dispatch"],
  },
  "carrying-forwarding": {
    heading: "A local base for your distribution orders",
    intro:
      "Your factory can send goods to Hisar in bulk while your sales team continues to take orders from dealers. We hold the stock and release quantities against your instructions.",
    focus: "What we coordinate on your behalf",
    points: [
      [
        "Inbound goods",
        "Match supplier deliveries to your product list and flag any quantity differences.",
      ],
      [
        "Dealer orders",
        "Use approved release instructions to pick the right quantities and identify each customer’s cartons.",
      ],
      [
        "Onward movement",
        "Arrange collection and connect each dispatch to the relevant order and paperwork.",
      ],
    ],
    process: "From bulk receipt to dealer delivery",
    example: "Who handles each decision?",
    context:
      "Agree the responsibilities before the first consignment arrives. This example shows how a manufacturer and a forwarding team can divide the work.",
    columns: ["Your business", "Gaytri Logistics"],
    rows: [
      [
        "Confirms incoming quantities",
        "Checks the delivery against the record",
      ],
      ["Approves a dealer order", "Picks and prepares the goods"],
      ["Confirms delivery instructions", "Coordinates collection and dispatch"],
      ["Reviews stock needs", "Shares the remaining balance"],
    ],
    faq: [
      [
        "Is carrying and forwarding the same as road transport?",
        "Transport moves a load between locations. Carrying and forwarding also covers receiving stock, holding it and preparing orders before the vehicle arrives.",
      ],
      [
        "Can we start with a single product range?",
        "Share the item codes, pack sizes, usual quantities and expected number of dealer orders. We can plan the initial arrangement around that range.",
      ],
      [
        "Who approves changes to dealer orders?",
        "Tell us who can authorise changes and how they will send revisions. We’ll check amended instructions before releasing goods.",
      ],
      [
        "How do we set a regular dispatch schedule?",
        "Share your order cut-off times, dealer locations and receiving days. We use these to agree on when orders need approval, packing and collection.",
      ],
      [
        "What do we need to agree on before sending stock?",
        "Confirm the product list, opening quantities, handling instructions and who can authorise releases. We also agree on how often to review stock and dispatch records.",
      ],
    ],
    related: ["warehousing", "distribution-dispatch"],
  },
};
