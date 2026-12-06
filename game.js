"use strict";

    const levels = [
      {
        name: "Village Market", title: "A fresh start in the village", item: "grain", unit: "sacks",
        emoji: "🌾", place: "Village bakery", startCash: 40, capacity: 12, buy: 4, sell: 5, contract: 7,
        order: 6, deliveryGoal: 18, cashGoal: 120, winTitle: "The village trusts you!",
        intro: "Farmers have brought in their grain, and the village bakery needs a delivery tomorrow. Buy carefully, choose how much to promise, and build a thriving market.",
        events: [
          ["🌤️", "The farmers' carts arrive", "Local farmers offer fresh grain at the usual price. The bakery has posted an order for tomorrow.", 0, 0, 0],
          ["🥖", "Baking day", "The bakery pays 7 coins per sack for up to 6 sacks. Sell grain to the bakery and watch its remaining demand.", 0, 2, 0],
          ["🪵", "Timber delivery", "The sawmill offers discounted boards for 3 coins each. A carpenter measures the stalls for the upcoming market fair; keep boards in your warehouse for the next phase.", -1, 0, 0],
          ["🛠️", "Stall repairs", "The carpenter pays 7 coins per board for up to 4 boards. Farmers bring a second grain delivery; buy grain and reserve sacks for the bakery's next order.", 0, 0, 0],
          ["🎪", "Fair preparations", "Food vendors publish tomorrow's grain order for up to 6 sacks. Carpenters still need 2 boards today at 7 coins each, making room in your warehouse worthwhile.", 0, 0, 0],
          ["🎉", "Village fair", "Food vendors buy grain at the advertised price of 7 coins per sack. Make your final sales and finish with at least 120 coins.", 0, 0, 0]
        ]
      },
      {
        name: "Harbor Town", title: "Opportunity in Harbor Town", item: "fish", unit: "crates",
        emoji: "🐟", place: "Harbor Inn", startCash: 65, capacity: 12, buy: 7, sell: 9, contract: 11,
        order: 4, deliveryGoal: 16, cashGoal: 120, winTitle: "The port is booming!",
        intro: "Fishing boats crowd the harbor. Keep an eye on the tide, trade your catch, and supply the inn before its next busy morning.",
        events: [
          ["⛵", "Morning catch", "Fishing boats unload cheap fish. The Harbor Inn posts how many crates it needs for tomorrow's supper.", -1, 0, 0],
          ["🍲", "Supper service", "The Harbor Inn pays a premium for up to 4 crates at its posted limit. The sawmill offers boards today for the dock crews' timber purchase tomorrow.", 0, 2, 0],
          ["⚓", "Pier repairs", "Dock crews buy up to 4 boards. A storm bulletin warns that fishing boats will stay ashore tomorrow, while today's fresh catch is still available.", 0, 0, 0],
          ["⛈️", "Boats ashore", "The storm keeps fishing boats ashore, reducing fresh supply and raising the price by one coin. Sell your last usable fish or buy up to 4 crates at the higher rate and reserve them for the fleet's return.", 1, 0, 0],
          ["🚢", "Fleet returns", "Fish prices drop. A departing fish ship orders 4 crates at 12 coins each, while a grain ship orders 6 sacks at 7 coins each for tomorrow.", -1, 0, 1],
          ["🌅", "Departure tide", "Fill either or both ship orders before they sail. Their different quantities and prices reward players who planned their final warehouse load.", 0, 0, 0]
        ]
      },
      {
        name: "Mountain Pass", title: "Trade across the mountains", item: "timber", unit: "boards", deliveryUnit: "items",
        emoji: "🪵", place: "Summit", startCash: 90, capacity: 12, buy: 8, sell: 10, contract: 13,
        order: 4, deliveryGoal: 24, cashGoal: 155, winTitle: "The summit rewards your trade!",
        intro: "A high mountain pass brings traders and their goods together. Read the market, manage your warehouse, and supply local buyers to make a name among the region's traders.",
        events: [
          ["🪵", "Valley depot", "Timber is discounted at the valley depot today. The Summit posts tomorrow's buying price at 13 coins per board, up to 4 boards. Calculate your margin before loading for the climb.", -2, 0, 0],
          ["🏗️", "Summit scaffolds", "Builders buy up to 4 boards at 13 coins each. Summit miners offer discounted iron for the Valley Smiths' order tomorrow.", -2, 0, 0],
          ["⚒️", "Smiths' market", "Valley Smiths buy iron at 13 coins per bar. A road notice warns that travel will cost 8 coins tomorrow while crews clear a rockfall.", 0, 0, 0],
          ["🛒", "Toll day", "The 8-coin road toll applies for this market day only. The mountain bazaar buys up to 3 boards at 11 coins each, so local trading can still earn a modest profit.", 0, 0, 0],
          ["🛤️", "Road reopened", "The road is open again, restoring the normal 4-coin fare for each trip. The Summit orders 6 sacks of grain at 7 coins each, and the Valley Smiths order 4 iron bars at 13 coins each for tomorrow.", 0, 0, 0],
          ["⛰️", "Last crossing", "Choose the Valley or Summit to start. Both final orders remain open. Each crossing costs 4 coins and one of your 3 actions, so weigh the fare and travel action against the extra order.", 0, 0, 0]
        ]
      },
      {
        name: "Desert Caravan", title: "Trade across the dunes", item: "spice", unit: "pouches",
        emoji: "🧂", place: "Oasis inn", startCash: 130, capacity: 12, buy: 11, sell: 14, contract: 18,
        order: 3, deliveryGoal: 18, cashGoal: 205, winTitle: "A legendary caravan!",
        intro: "A caravan has reached the oasis with precious spices. Plan your trades around the long crossing and the inn's appetite for tomorrow.",
        events: [
          ["📜", "Festival tenders", "Choose one contract due on Phase 24. The banquet needs 5 sacks of grain and 3 crates of fish; the stage crew needs 4 timber boards and 4 dyed-cloth pieces. Stock up during the remaining market days.", 0, 0, 0],
          ["🧵", "Cloth auction", "Weavers discount dyed cloth, and grain is plentiful. Contract holders can secure their required goods early.", 0, 0, 0],
          ["🎭", "Stage expression", "A second stage pushes up timber prices. Festival builders buy up to 4 boards for 11 coins each; sell now for immediate profit or hold them for the Stage Crew tender due on Phase 24.", 0, 0, 0],
          ["🍽️", "Extra tables", "Festival inns buy up to 3 grain sacks for 6 coins each. The fishing fleet arrives tomorrow; banquet traders can wait for fish at 5 coins per crate.", 0, 0, 0],
          ["📦", "Last deliveries", "The fishing fleet brings fresh fish and the final timber shipment arrives. Banquet fish costs 5 coins per crate; timber costs 8 coins per board. Check which tender goods you still need before tomorrow's deadline.", 0, 0, 1],
          ["🎉", "Opening night", "A fully stocked selected tender is accepted at its promised payment; incomplete tenders go unpaid. Sell surplus spice and festival goods in the final market: the bazaar pays 15 coins per spice pouch, the Oasis Inn pays 19 for up to 3, pottery buyers pay 13 for up to 4, and cloth buyers pay 16 for up to 3. End the day to check both delivery and cash goals.", 0, 1, 1]
        ]
      },
      {
        name: "Capital Exchange", title: "Your name in the ledger", item: "copper", unit: "bars",
        emoji: "🪙", place: "Royal foundry", startCash: 190, capacity: 12, buy: 15, sell: 19, contract: 24,
        order: 3, deliveryGoal: 18, cashGoal: 300, winTitle: "Master of the markets!",
        intro: "Welcome to the capital, where every decision moves the exchange. Trade copper wisely and fulfill the royal foundry's orders to claim your title.",
        events: [
          ["🚢", "Capital commission", "The capital orders 4 sacks of grain, 3 pieces of cloth, and 2 crates of fish for Phase 30. The commission payout is pending announcement. Start at the docks: grain is discounted there, and the capital cloth market is open. Travel between markets is free.", 0, 0, 0],
          ["🚚", "Merchant convoy", "A convoy discounts cloth to 8 coins per piece for this phase only. Capital bakers pay 15 coins per grain sack for up to 10 sacks, so sell carefully if you have grain saved for the Phase 30 commission.", 0, 0, 0],
          ["🌉", "Warehouse squeeze", "Bridge builders order 5 timber boards at 18 coins each for tomorrow. Buy boards from suppliers for 12 coins each; a complete delivery earns 30 coins profit when Phase 28 opens. The commission needs 9 warehouse slots, so the 5-board order competes for space in your 12-slot warehouse. Workshops also raise copper's bazaar price by one coin today.", 0, 1, 0],
          ["🌉", "Bridge market", "The bridge builders' five-board order settles at the capital for 18 coins per board if it was fully stocked. A harbor bulletin confirms tomorrow's fish landing at the docks, giving you time to plan for the next market.", 0, 0, 0],
          ["🐟", "Final catch", "Five crates of fresh fish arrive at the docks for 8 coins per crate. The fish expires at the end of Phase 30. The trip to the capital costs 5 coins and one action; delivering the commission's 2 crates takes one more action. You have 3 actions, so the trip and delivery need 2 actions total.", 0, 0, 0],
          ["🎆", "Grand market finale", "The city's final celebration brings high demand across the exchange.", 0, 1, 1]
        ]
      }
    ];

    const harborFishOrder = { item: "fish", unit: "crates", quantity: 4, price: 12, buyer: "Fish ship" };
    const harborGrainOrder = { item: "grain", unit: "sacks", quantity: 6, price: 7, buyPrice: 4, buyer: "Grain ship" };
    const mountainGrainOrder = { item: "grain", unit: "sacks", quantity: 6, price: 7, buyPrice: 4, buyer: "Summit" };
    const mountainIronOrder = { item: "iron", unit: "bars", quantity: 4, price: 13, buyPrice: 6, buyer: "Valley Smiths" };
    const mountainTravelCost = 8;
    const mountainNormalFare = 4;
    const mountainLocalDemand = 3;
    const mountainLocalPrice = 11;
    const caravanFestivalGoods = [
      {
        id: "pottery", item: "pottery", name: "pottery", displayName: "Festival pottery",
        unit: "pieces", buyPrice: 8, sellPrice: 13, quantity: 4, buyer: "festival pottery buyers",
        boxId: "festival-pottery-box", headingId: "festival-pottery-heading",
        buyInputId: "festival-pottery-buy-input", buyButtonId: "festival-pottery-buy-button",
        buyLimitId: "festival-pottery-buy-limit", sellInputId: "festival-pottery-sell-input",
        sellButtonId: "festival-pottery-sell-button", sellLimitId: "festival-pottery-sell-limit",
        profitId: "festival-pottery-profit", demandId: "festival-pottery-demand"
      },
      {
        id: "dyedCloth", item: "dyed cloth", name: "dyed cloth", displayName: "Dyed cloth",
        unit: "pieces", buyPrice: 10, sellPrice: 16, quantity: 3, buyer: "festival cloth buyers",
        boxId: "festival-cloth-box", headingId: "festival-cloth-heading",
        buyInputId: "festival-cloth-buy-input", buyButtonId: "festival-cloth-buy-button",
        buyLimitId: "festival-cloth-buy-limit", sellInputId: "festival-cloth-sell-input",
        sellButtonId: "festival-cloth-sell-button", sellLimitId: "festival-cloth-sell-limit",
        profitId: "festival-cloth-profit", demandId: "festival-cloth-demand"
      }
    ];
    const capitalCommissionGoods = [
      {
        id: "grain", item: "grain", displayName: "grain", unit: "sacks",
        quantity: 4, buyPrice: 3, market: "Docks", boxId: "capital-grain-box",
        headingId: "capital-grain-heading", progressId: "capital-grain-progress",
        inputId: "capital-grain-input", buttonId: "capital-grain-button",
        limitId: "capital-grain-limit"
      },
      {
        id: "cloth", item: "cloth", displayName: "cloth", unit: "pieces",
        quantity: 3, buyPrice: 10, market: "Capital", boxId: "capital-cloth-box",
        headingId: "capital-cloth-heading", progressId: "capital-cloth-progress",
        inputId: "capital-cloth-input", buttonId: "capital-cloth-button",
        limitId: "capital-cloth-limit"
      },
      {
        id: "fish", item: "fish", displayName: "fish", unit: "crates",
        quantity: 2, buyPrice: 8, market: "Docks", boxId: "capital-fish-box",
        headingId: "capital-fish-heading", progressId: "capital-fish-progress",
        inputId: "capital-fish-input", buttonId: "capital-fish-button",
        limitId: "capital-fish-limit"
      }
    ];
    const capitalConvoyClothPrice = 8;
    const capitalBakerGrainPrice = 15;
    const capitalBakerGrainDemand = 10;
    const capitalBridgeOrder = {
      quantity: 5, item: "boards", unit: "boards", buyPrice: 12, price: 18, buyer: "Bridge builders"
    };
    const capitalFishLandingSupply = 5;
    const capitalFishExpiryPhase = 30;
    const capitalRouteFare = 5;
    const capitalRouteActions = 3;
    const capitalTravelActions = 1;
    const capitalDeliveryActions = 1;
    const caravanTenderGoods = [
      {
        id: "grain", item: "grain", displayName: "Grain", unit: "sacks",
        buyPrice: 4, tenderPrice: 7, boxId: "tender-grain-box", headingId: "tender-grain-heading",
        progressId: "tender-grain-progress", inputId: "tender-grain-buy-input", buttonId: "tender-grain-buy-button",
        limitId: "tender-grain-buy-limit"
      },
      {
        id: "fish", item: "fish", displayName: "Fish", unit: "crates",
        buyPrice: 7, tenderPrice: 12, boxId: "tender-fish-box", headingId: "tender-fish-heading",
        progressId: "tender-fish-progress", inputId: "tender-fish-buy-input", buttonId: "tender-fish-buy-button",
        limitId: "tender-fish-buy-limit"
      },
      {
        id: "timber", item: "boards", displayName: "Timber", unit: "boards",
        buyPrice: 8, tenderPrice: 13, boxId: "tender-timber-box", headingId: "tender-timber-heading",
        progressId: "tender-timber-progress", inputId: "tender-timber-buy-input", buttonId: "tender-timber-buy-button",
        limitId: "tender-timber-buy-limit"
      },
      {
        id: "cloth", item: "dyed cloth", displayName: "Dyed cloth", unit: "pieces",
        buyPrice: 10, tenderPrice: 16, boxId: "tender-cloth-box", headingId: "tender-cloth-heading",
        progressId: "tender-cloth-progress", inputId: "tender-cloth-buy-input", buttonId: "tender-cloth-buy-button",
        limitId: "tender-cloth-buy-limit"
      }
    ];
    const caravanTenders = [
      {
        id: "banquet", name: "Banquet", buyer: "Festival banquet",
        buttonId: "choose-banquet-tender",
        goods: [{ goodId: "grain", quantity: 5 }, { goodId: "fish", quantity: 3 }]
      },
      {
        id: "stageCrew", name: "Stage crew", buyer: "Festival stage crew",
        buttonId: "choose-stage-tender",
        goods: [{ goodId: "timber", quantity: 4 }, { goodId: "cloth", quantity: 4 }]
      }
    ];

    const state = {
      level: 0, day: 1, cash: 40, stock: 0, delivered: 0, completedLevels: [],
      pendingDelivery: 0, pendingPrice: 0, pendingPlace: "", buyerDemandRemaining: 6,
      grainBuyerDemandRemaining: 0, mountainLocation: "", mountainActionsRemaining: 0,
      festivalBuyerDemandRemaining: { pottery: 0, dyedCloth: 0 },
      caravanTimberBuyerDemandRemaining: 0,
      caravanGrainBuyerDemandRemaining: 0,
      caravanTenderId: "", caravanTenderStatus: "offered", caravanTenderPayout: 0, caravanTenderMissing: [],
      capitalCommissionStatus: "posted",
      capitalGrainBuyerDemandRemaining: 0,
      capitalBridgeOrderStatus: "upcoming",
      capitalBridgeOrderPayout: 0,
      capitalBridgeOrderMissing: 0,
      capitalLocation: "",
      capitalRouteActionsRemaining: 0,
      capitalFishBought: 0,
      capitalFishDelivered: 0,
      inventoryLots: [], log: [], finished: false, locked: false
    };

    const byId = (id) => document.getElementById(id);
    const el = {
      hero: document.querySelector(".hero"),
      levelEyebrow: byId("level-eyebrow"), levelTitle: byId("level-title"), levelCopy: byId("level-copy"),
      cash: byId("cash-value"), stock: byId("stock-value"), capacity: byId("capacity-value"),
      stockUnit: byId("stock-unit"), warehouseIcon: byId("warehouse-icon"), deliveryUnit: byId("delivery-unit"),
      delivered: byId("delivered-value"), deliveryGoal: byId("delivery-goal-value"), day: byId("day-value"),
      phase: byId("phase-chip"), marketSubtitle: byId("market-subtitle"), eventIcon: byId("event-icon"),
      eventTitle: byId("event-title"), eventCopy: byId("event-copy"), buyPrice: byId("buy-price"),
      sellPrice: byId("sell-price"), sellPriceLabel: byId("sell-price-label"),
      contractPrice: byId("contract-price"),
      contractPriceLabel: byId("contract-price-label"),
      supplierLabel: byId("supplier-price-label"), buyInput: byId("buy-quantity"),
      buyBox: byId("buy-trade-box"), sellInput: byId("sell-quantity"),
      buyButton: byId("buy-button"), sellButton: byId("sell-button"),
      grainBuyBox: byId("grain-buy-box"), grainBuyInput: byId("grain-buy-quantity"),
      grainBuyButton: byId("grain-buy-button"), grainBuyAfford: byId("grain-buy-afford-note"),
      grainBuyInputLabel: byId("grain-buy-input-label"), grainBuyUnit: byId("grain-buy-unit"),
      grainBuyHeading: byId("grain-buy-heading"),
      grainSellBox: byId("grain-sell-box"), grainSellInput: byId("grain-sell-quantity"),
      grainSellButton: byId("grain-sell-button"), grainSellHeading: byId("grain-sell-heading"),
      grainSellStock: byId("grain-sell-stock-note"), grainSellUnit: byId("grain-sell-unit"),
      grainSellInputLabel: byId("grain-sell-input-label"), grainSaleProfit: byId("grain-sale-profit-note"),
      grainBuyerDemand: byId("grain-buyer-demand-note"),
      grainOrderSummary: byId("grain-order-summary"), grainOrderQuantity: byId("grain-order-quantity"),
      grainOrderUnit: byId("grain-order-unit"), grainOrderRate: byId("grain-order-rate"),
      mountainCrossingBox: byId("mountain-crossing-box"), mountainActionsNote: byId("mountain-actions-note"),
      mountainStartControls: byId("mountain-start-controls"), startValley: byId("start-valley-button"),
      startSummit: byId("start-summit-button"), mountainLocationControls: byId("mountain-location-controls"),
      mountainLocationLabel: byId("mountain-location-label"), mountainCrossButton: byId("mountain-cross-button"),
      festivalGoods: caravanFestivalGoods.map((good) => ({
        box: byId(good.boxId), heading: byId(good.headingId),
        buyInput: byId(good.buyInputId), buyButton: byId(good.buyButtonId), buyLimit: byId(good.buyLimitId),
        sellInput: byId(good.sellInputId), sellButton: byId(good.sellButtonId), sellLimit: byId(good.sellLimitId),
        profit: byId(good.profitId), demand: byId(good.demandId)
      })),
      caravanTenderPanel: byId("caravan-tender-panel"), caravanTenderHeading: byId("caravan-tender-heading"),
      caravanTenderStatus: byId("caravan-tender-status"), caravanTenderCopy: byId("caravan-tender-copy"),
      caravanTenderChoiceControls: byId("caravan-tender-choice-controls"),
      caravanTenders: caravanTenders.map((tender) => byId(tender.buttonId)),
      caravanTenderGoods: caravanTenderGoods.map((good) => ({
        box: byId(good.boxId), heading: byId(good.headingId), progress: byId(good.progressId),
        input: byId(good.inputId), button: byId(good.buttonId), limit: byId(good.limitId)
      })),
      capitalCommissionGoods: capitalCommissionGoods.map((good) => ({
        box: byId(good.boxId), heading: byId(good.headingId), progress: byId(good.progressId),
        input: byId(good.inputId), button: byId(good.buttonId), limit: byId(good.limitId)
      })),
      capitalCommissionPanel: byId("capital-commission-panel"),
      capitalCommissionStatus: byId("capital-commission-status"),
      capitalCommissionSummary: byId("capital-commission-summary"),
      standardOrderSummary: byId("standard-order-summary"),
      capitalBridgeOrderPanel: byId("capital-bridge-order-panel"),
      capitalBridgeOrderStatus: byId("capital-bridge-order-status"),
      capitalBridgeOrderCopy: byId("capital-bridge-order-copy"),
      capitalBridgeOrderSummary: byId("capital-bridge-order-summary"),
      capitalBridgeTimberBox: byId("capital-bridge-timber-box"),
      capitalBridgeTimberProgress: byId("capital-bridge-timber-progress"),
      capitalBridgeTimberInput: byId("capital-bridge-timber-input"),
      capitalBridgeTimberButton: byId("capital-bridge-timber-button"),
      capitalBridgeTimberLimit: byId("capital-bridge-timber-limit"),
      capitalFishRoutePanel: byId("capital-fish-route-panel"),
      capitalFishRouteLocation: byId("capital-fish-route-location"),
      capitalFishRouteCopy: byId("capital-fish-route-copy"),
      capitalFishTravelButton: byId("capital-fish-travel-button"),
      capitalFishDeliverButton: byId("capital-fish-deliver-button"),
      capitalGrainSaleBox: byId("capital-grain-sale-box"),
      capitalGrainSaleInput: byId("capital-grain-sale-input"),
      capitalGrainSaleButton: byId("capital-grain-sale-button"),
      capitalGrainSaleStock: byId("capital-grain-sale-stock"),
      capitalGrainSaleProfit: byId("capital-grain-sale-profit"),
      caravanTimberSaleBox: byId("caravan-timber-sale-box"),
      caravanTimberSaleInput: byId("caravan-timber-sale-quantity"),
      caravanTimberSaleButton: byId("caravan-timber-sale-button"),
      caravanTimberSaleStock: byId("caravan-timber-sale-stock"),
      caravanTimberSaleProfit: byId("caravan-timber-sale-profit"),
      caravanGrainSaleBox: byId("caravan-grain-sale-box"),
      caravanGrainSaleInput: byId("caravan-grain-sale-quantity"),
      caravanGrainSaleButton: byId("caravan-grain-sale-button"),
      caravanGrainSaleStock: byId("caravan-grain-sale-stock"),
      caravanGrainSaleProfit: byId("caravan-grain-sale-profit"),
      caravanFinalSuppliesBox: byId("caravan-final-supplies-box"),
      caravanFinalSuppliesNeeded: byId("caravan-final-supplies-needed"),
      caravanFinalSuppliesCash: byId("caravan-final-supplies-cash"),
      caravanFinalSuppliesSpace: byId("caravan-final-supplies-space"),
      orderIcon: byId("order-icon"),
      buyAfford: byId("buy-afford-note"), buyHeading: byId("buy-heading"), buyInputLabel: byId("buy-input-label"),
      buyUnit: byId("buy-unit"), sellHeading: byId("sell-heading"), sellInputLabel: byId("sell-input-label"),
      sellUnit: byId("sell-unit"), sellStock: byId("sell-stock-note"), endDay: byId("end-day-button"),
      saleProfit: byId("sale-profit-note"), buyerDemand: byId("buyer-demand-note"),
      place: byId("order-copy"), placeName: byId("place-name"), orderQuantity: byId("order-quantity"),
      orderUnit: byId("order-unit"), orderUnitRate: byId("order-unit-rate"), orderRate: byId("order-rate"),
      orderKicker: byId("order-kicker"), contractWrap: byId("contract-input-wrap"),
      contractLabel: byId("contract-label"),
      contractInput: byId("contract-quantity"), contractLimit: byId("contract-limit"),
      contractNote: byId("contract-note"), goalTitle: byId("goal-title"), goalCash: byId("goal-cash-label"), goalProgress: byId("goal-progress"),
      goalBar: document.querySelector('[role="progressbar"]'), goalHint: byId("goal-hint"),
      log: byId("log-list"), levelList: byId("level-list"), levelCaption: byId("level-caption"),
      retry: byId("retry-button"), modal: byId("result-modal"), resultIcon: byId("result-icon"),
      resultTitle: byId("result-title"), resultCopy: byId("result-copy"), resultActions: byId("result-actions"),
      toast: byId("toast")
    };

    let toastTimer;

    function currentLevel() { return levels[state.level]; }
    function currentEvent() { return currentLevel().events[state.day - 1]; }
    function isBakingDay() { return state.level === 0 && state.day === 2; }
    function isTimberDay() { return state.level === 0 && state.day === 3; }
    function isStallRepairDay() { return state.level === 0 && state.day === 4; }
    function isFairPrepDay() { return state.level === 0 && state.day === 5; }
    function isVillageFairDay() { return state.level === 0 && state.day === 6; }
    function isHarborSupperDay() { return state.level === 1 && state.day === 2; }
    function isPierRepairsDay() { return state.level === 1 && state.day === 3; }
    function isHarborStormDay() { return state.level === 1 && state.day === 4; }
    function isHarborFleetOrderDay() { return state.level === 1 && state.day === 5; }
    function isHarborDepartureDay() { return state.level === 1 && state.day === 6; }
    function isMountainDepotDay() { return state.level === 2 && state.day === 1; }
    function isMountainScaffoldsDay() { return state.level === 2 && state.day === 2; }
    function isMountainSmithMarketDay() { return state.level === 2 && state.day === 3; }
    function isMountainTollDay() { return state.level === 2 && state.day === 4; }
    function isMountainFinalPrepDay() { return state.level === 2 && state.day === 5; }
    function isMountainFinalSaleDay() { return state.level === 2 && state.day === 6; }
    function isCaravanTenderOfferDay() { return state.level === 3 && state.day === 1; }
    function isCaravanTenderPrepDay() { return state.level === 3 && state.day >= 1 && state.day <= 5; }
    function isCaravanClothAuctionDay() { return state.level === 3 && state.day === 2; }
    function isCaravanStageExpressionDay() { return state.level === 3 && state.day === 3; }
    function isCaravanExtraTablesDay() { return state.level === 3 && state.day === 4; }
    function isCaravanFleetDay() { return state.level === 3 && state.day === 5; }
    function isCaravanFestivalDay() { return state.level === 3 && state.day === 6; }
    function isCapitalCommissionLevel() { return state.level === 4; }
    function isCapitalConvoyDay() { return state.level === 4 && state.day === 2; }
    function isCapitalBridgeOfferDay() { return state.level === 4 && state.day === 3; }
    function isCapitalBridgeSettlementDay() { return state.level === 4 && state.day === 4; }
    function isCapitalFinalCatchDay() { return state.level === 4 && state.day === 5; }
    function isCapitalFishExpiryDay() { return state.level === 4 && state.day === 6; }
    function isCapitalFishRouteDay() { return isCapitalFinalCatchDay() || isCapitalFishExpiryDay(); }
    function currentCaravanTender() {
      return caravanTenders.find((tender) => tender.id === state.caravanTenderId) || null;
    }
    function caravanTenderGood(goodId) {
      return caravanTenderGoods.find((good) => good.id === goodId);
    }
    function caravanTenderGoodBuyPrice(good) {
      if (isCaravanClothAuctionDay() && good.id === "grain") return 3;
      if (isCaravanClothAuctionDay() && good.id === "cloth") return 8;
      if (isCaravanFleetDay() && good.id === "fish") return 5;
      return good.buyPrice;
    }
    function caravanTenderShortfalls() {
      const tender = currentCaravanTender();
      if (!tender) return [];
      return tender.goods
        .map((requirement) => {
          const good = caravanTenderGood(requirement.goodId);
          const quantity = Math.max(0, requirement.quantity - currentProductStock(good));
          return quantity > 0
            ? { good, quantity, unitPrice: caravanTenderGoodBuyPrice(good) }
            : null;
        })
        .filter(Boolean);
    }
    function mountainFareForNextMarket() {
      if (isMountainSmithMarketDay()) return mountainTravelCost;
      return isMountainTollDay() ? mountainNormalFare : 0;
    }
    function currentGrainOrder() {
      return isMountainFinalPrepDay() || isMountainFinalSaleDay() ? mountainGrainOrder : harborGrainOrder;
    }
    function currentOrderBuyer() {
      return isFairPrepDay() || isVillageFairDay()
        ? "Food vendors"
        : isHarborFleetOrderDay() ? harborFishOrder.buyer
          : isHarborDepartureDay() ? "Departing ships"
            : isMountainScaffoldsDay() || isMountainSmithMarketDay() ? "Valley Smiths" : currentLevel().place;
    }
    function currentProduct() {
      if (isHarborSupperDay()) {
        return { ...currentLevel(), item: "boards", unit: "boards", emoji: "🪵", buy: 3, sell: 0, contract: 0, place: "Sawmill" };
      }
      if (isMountainScaffoldsDay()) {
        return { ...currentLevel(), item: "iron", unit: "bars", emoji: "🔩", buy: 8, sell: 10, contract: 13, place: "Valley Smiths" };
      }
      if (isMountainSmithMarketDay()) {
        return { ...currentLevel(), item: "iron", unit: "bars", emoji: "🔩", buy: 0, sell: 0, contract: 0, place: "Valley Smiths" };
      }
      if (isMountainFinalPrepDay()) {
        return { ...currentLevel(), item: mountainIronOrder.item, unit: mountainIronOrder.unit, emoji: "🔩", buy: mountainIronOrder.buyPrice, sell: 10, contract: 0, place: mountainIronOrder.buyer };
      }
      if (isMountainFinalSaleDay()) {
        return { ...currentLevel(), item: mountainIronOrder.item, unit: mountainIronOrder.unit, emoji: "🔩", buy: 0, sell: mountainIronOrder.price, contract: 0, place: mountainIronOrder.buyer };
      }
      if (isTimberDay()) {
        return { ...currentLevel(), item: "boards", unit: "boards", emoji: "🪵", buy: 4, sell: 0, contract: 0, place: "Carpenter" };
      }
      return currentLevel();
    }
    function currentSellProduct() {
      if (isHarborDepartureDay()) {
        return { ...currentLevel(), sell: harborFishOrder.price, place: harborFishOrder.buyer };
      }
      if (isMountainScaffoldsDay()) {
        return { ...currentLevel(), sell: 13, place: "Builders" };
      }
      if (isMountainSmithMarketDay()) {
        return { ...currentLevel(), item: "iron", unit: "bars", emoji: "🔩", sell: 13, place: "Valley Smiths" };
      }
      if (isMountainTollDay()) {
        return { ...currentLevel(), sell: mountainLocalPrice, place: "Mountain bazaar" };
      }
      if (isMountainFinalSaleDay()) {
        return { ...currentLevel(), item: mountainIronOrder.item, unit: mountainIronOrder.unit, emoji: "🔩", sell: mountainIronOrder.price, place: mountainIronOrder.buyer };
      }
      if (isHarborSupperDay()) {
        return { ...currentLevel(), sell: currentLevel().sell, place: currentLevel().place };
      }
      if (isPierRepairsDay()) {
        return { item: "boards", unit: "boards", emoji: "🪵", sell: 7, place: "Dock crews" };
      }
      if (isStallRepairDay() || isFairPrepDay()) {
        return { item: "boards", unit: "boards", emoji: "🪵", sell: 7, place: "Carpenter" };
      }
      if (isVillageFairDay()) {
        return { ...currentLevel(), sell: currentLevel().contract, place: "Food vendors" };
      }
      return currentProduct();
    }

    function currentProductStock(product) {
      const selectedProduct = product || currentProduct();
      return state.inventoryLots
        .filter((lot) => lot.item === selectedProduct.item)
        .reduce((total, lot) => total + lot.quantity, 0);
    }

    function singularUnit(unit) {
      if (unit.endsWith("ches")) return unit.slice(0, -2);
      return unit.endsWith("s") ? unit.slice(0, -1) : unit;
    }

    function quantityWithUnit(quantity, unit) {
      const singular = singularUnit(unit);
      return `${quantity} ${quantity === 1 ? singular : unit}`;
    }

    function prices() {
      const event = currentEvent();
      const buyProduct = currentProduct();
      const sellProduct = currentSellProduct();
      return {
        buy: Math.max(1, buyProduct.buy + event[3]),
        sell: isTimberDay() ? 0 : isStallRepairDay() || isFairPrepDay() || isVillageFairDay() || isHarborDepartureDay()
          ? sellProduct.sell
          : Math.max(1, sellProduct.sell + event[4]),
        contract: isTimberDay() ? 0 : Math.max(1, buyProduct.contract + event[5])
      };
    }
    function maxBuy() {
      if (isHarborDepartureDay() || isMountainSmithMarketDay() || isMountainFinalSaleDay()) return 0;
      const p = prices();
      const supplyLimit = isHarborStormDay()
        ? currentLevel().order
        : isMountainFinalPrepDay() ? mountainIronOrder.quantity : currentLevel().capacity;
      return Math.max(0, Math.min(
        Math.floor(state.cash / p.buy),
        currentLevel().capacity - state.stock,
        supplyLimit
      ));
    }
    function maxGrainBuy() {
      if (!isHarborFleetOrderDay() && !isMountainFinalPrepDay()) return 0;
      const order = currentGrainOrder();
      return Math.max(0, Math.min(
        Math.floor(state.cash / order.buyPrice),
        currentLevel().capacity - state.stock,
        order.quantity
      ));
    }
    function maxFestivalGoodBuy(good) {
      if (!isCaravanFestivalDay()) return 0;
      return Math.max(0, Math.min(
        Math.floor(state.cash / good.buyPrice),
        currentLevel().capacity - state.stock,
        state.festivalBuyerDemandRemaining[good.id] - currentProductStock(good)
      ));
    }
    function maxFestivalGoodSell(good) {
      if (!isCaravanFestivalDay()) return 0;
      return Math.max(0, Math.min(
        state.festivalBuyerDemandRemaining[good.id],
        currentProductStock(good)
      ));
    }
    function maxCaravanTenderGoodBuy(good) {
      if (!isCaravanTenderPrepDay()) return 0;
      const tender = currentCaravanTender();
      const requirement = tender && tender.goods.find((entry) => entry.goodId === good.id);
      if (!requirement) return 0;
      return Math.max(0, Math.min(
        Math.floor(state.cash / caravanTenderGoodBuyPrice(good)),
        currentLevel().capacity - state.stock,
        requirement.quantity - currentProductStock(good)
      ));
    }
    function maxCapitalCommissionGoodBuy(good) {
      if (!isCapitalCommissionLevel()) return 0;
      if (good.id === "fish" && (!isCapitalFinalCatchDay() || state.capitalLocation !== "docks")) return 0;
      const supplyLimit = good.id === "grain"
        ? capitalBakerGrainDemand
        : good.id === "fish" ? capitalFishLandingSupply : good.quantity;
      const alreadyBought = good.id === "fish" ? state.capitalFishBought : currentProductStock(good);
      return Math.max(0, Math.min(
        Math.floor(state.cash / capitalCommissionGoodBuyPrice(good)),
        currentLevel().capacity - state.stock,
        supplyLimit - alreadyBought
      ));
    }
    function capitalCommissionGoodBuyPrice(good) {
      return isCapitalConvoyDay() && good.id === "cloth" ? capitalConvoyClothPrice : good.buyPrice;
    }
    function maxCapitalGrainSell() {
      if (!isCapitalConvoyDay()) return 0;
      return Math.max(0, Math.min(
        state.capitalGrainBuyerDemandRemaining,
        currentProductStock(capitalCommissionGoods.find((good) => good.id === "grain"))
      ));
    }
    function maxCapitalBridgeTimberBuy() {
      if (!isCapitalBridgeOfferDay()) return 0;
      return Math.max(0, Math.min(
        Math.floor(state.cash / capitalBridgeOrder.buyPrice),
        currentLevel().capacity - state.stock,
        capitalBridgeOrder.quantity - currentProductStock(capitalBridgeOrder)
      ));
    }
    function capitalFishStock() {
      return currentProductStock(capitalCommissionGoods.find((good) => good.id === "fish"));
    }
    function maxCaravanTimberSell() {
      if (!isCaravanStageExpressionDay() || state.caravanTenderId !== "stageCrew") return 0;
      return Math.max(0, Math.min(
        state.caravanTimberBuyerDemandRemaining,
        currentProductStock(caravanTenderGood("timber"))
      ));
    }
    function maxCaravanGrainSell() {
      if (!isCaravanExtraTablesDay() || state.caravanTenderId !== "banquet") return 0;
      return Math.max(0, Math.min(
        state.caravanGrainBuyerDemandRemaining,
        currentProductStock(caravanTenderGood("grain"))
      ));
    }
    function maxContract() {
      return isBakingDay() || isTimberDay() || isVillageFairDay() || isHarborSupperDay() || isHarborFleetOrderDay() || isHarborDepartureDay() || isMountainSmithMarketDay() || isMountainTollDay() || isMountainFinalPrepDay() || isMountainFinalSaleDay()
        ? 0
        : Math.max(0, Math.min(currentLevel().order, currentProductStock()));
    }
    function maxSell() {
      const product = currentSellProduct();
      const reserved = product.item === currentProduct().item ? (Number(el.contractInput.value) || 0) : 0;
      const available = Math.max(0, currentProductStock(product) - reserved);
      if (isTimberDay()) return 0;
      if (isMountainFinalSaleDay() && (state.mountainLocation !== "valley" || state.mountainActionsRemaining < 1)) return 0;
      return isBakingDay() || isStallRepairDay() || isFairPrepDay() || isVillageFairDay() || isHarborSupperDay() || isPierRepairsDay() || isHarborDepartureDay() || isMountainScaffoldsDay() || isMountainSmithMarketDay() || isMountainTollDay() || isMountainFinalSaleDay()
        ? Math.min(available, state.buyerDemandRemaining)
        : available;
    }
    function maxGrainSell() {
      if (isMountainFinalSaleDay() && (state.mountainLocation !== "summit" || state.mountainActionsRemaining < 1)) return 0;
      return isHarborDepartureDay() || isMountainFinalSaleDay()
        ? Math.max(0, Math.min(
          currentGrainOrder().quantity,
          state.grainBuyerDemandRemaining,
          currentProductStock(currentGrainOrder())
        ))
        : 0;
    }
    function previewCosts(quantity, product) {
      const selectedProduct = product || currentProduct();
      let remaining = quantity;
      const costs = [];
      for (const lot of state.inventoryLots) {
        if (lot.item !== selectedProduct.item) continue;
        const count = Math.min(remaining, lot.quantity);
        for (let index = 0; index < count; index += 1) costs.push(lot.unitCost);
        remaining -= count;
        if (!remaining) break;
      }
      return costs;
    }
    function consumeInventory(quantity, product) {
      const selectedProduct = product || currentProduct();
      let remaining = quantity;
      const costs = [];
      while (remaining > 0) {
        const lotIndex = state.inventoryLots.findIndex((entry) => entry.item === selectedProduct.item);
        const lot = state.inventoryLots[lotIndex];
        const count = Math.min(remaining, lot.quantity);
        for (let index = 0; index < count; index += 1) costs.push(lot.unitCost);
        lot.quantity -= count;
        remaining -= count;
        if (lot.quantity === 0) state.inventoryLots.splice(lotIndex, 1);
      }
      state.stock -= quantity;
      return costs;
    }
    function unitProfitDescription(costs, salePrice, unit) {
      const profits = new Map();
      for (const cost of costs) {
        const profit = salePrice - cost;
        profits.set(profit, (profits.get(profit) || 0) + 1);
      }
      if (profits.size === 1) {
        const [profit] = profits.keys();
        const coin = Math.abs(profit) === 1 ? "coin" : "coins";
        return `${formatSignedCoins(profit)} ${coin} per ${singularUnit(unit)}`;
      }
      return [...profits.entries()]
        .map(([profit, quantity]) => {
          const coin = Math.abs(profit) === 1 ? "coin" : "coins";
          return `${formatSignedCoins(profit)} ${coin} on ${quantityWithUnit(quantity, unit)}`;
        })
        .join("; ");
    }
    function formatSignedCoins(amount) {
      return `${amount >= 0 ? "+" : "−"}${Math.abs(amount)}`;
    }
    function money(amount) { return `${amount} <span class="stat-unit">coins</span>`; }

    function render() {
      const level = currentLevel();
      const product = currentProduct();
      const sellProduct = currentSellProduct();
      const event = currentEvent();
      const p = prices();
      const bakingDay = isBakingDay();
      const timberDay = isTimberDay();
      const stallRepairDay = isStallRepairDay();
      const fairPrepDay = isFairPrepDay();
      const villageFairDay = isVillageFairDay();
      const harborSupperDay = isHarborSupperDay();
      const pierRepairsDay = isPierRepairsDay();
      const harborStormDay = isHarborStormDay();
      const harborFleetOrderDay = isHarborFleetOrderDay();
      const harborDepartureDay = isHarborDepartureDay();
      const mountainScaffoldsDay = isMountainScaffoldsDay();
      const mountainSmithMarketDay = isMountainSmithMarketDay();
      const mountainTollDay = isMountainTollDay();
      const mountainFinalPrepDay = isMountainFinalPrepDay();
      const mountainFinalSaleDay = isMountainFinalSaleDay();
      const caravanFestivalDay = isCaravanFestivalDay();
      const caravanTenderOfferDay = isCaravanTenderOfferDay();
      const caravanTenderPrepDay = isCaravanTenderPrepDay();
      const caravanStageExpressionDay = isCaravanStageExpressionDay();
      const caravanExtraTablesDay = isCaravanExtraTablesDay();
      const caravanFleetDay = isCaravanFleetDay();
      const selectedCaravanTender = currentCaravanTender();
      const maxCommit = maxContract();
      const contractQty = Math.min(maxCommit, Math.max(0, Number(el.contractInput.value) || 0));
      const storedProducts = new Set(state.inventoryLots.map((lot) => lot.item));

      el.hero.style.setProperty("--hero-icon", `"${level.emoji}"`);
      el.levelEyebrow.textContent = `Level ${state.level + 1} · ${level.name}`;
      el.levelTitle.textContent = level.title;
      el.levelCopy.textContent = level.intro;
      el.cash.innerHTML = money(state.cash);
      el.stock.textContent = state.stock;
      el.capacity.textContent = level.capacity;
      el.warehouseIcon.textContent = product.emoji;
      el.stockUnit.textContent = storedProducts.size > 1
        ? "goods"
        : (storedProducts.size === 1 ? state.inventoryLots[0].unit : product.unit);
      const deliveryUnit = level.deliveryUnit || level.unit;
      el.deliveryUnit.textContent = deliveryUnit;
      el.delivered.textContent = state.delivered;
      el.deliveryGoal.textContent = level.deliveryGoal;
      el.day.textContent = state.day;
      el.phase.textContent = `PHASE ${state.level * 6 + state.day} OF 30`;
      el.marketSubtitle.textContent = harborSupperDay
        ? `🐟 Fish & timber market · Day ${state.day}`
        : mountainScaffoldsDay
        ? "🪵 Timber & iron market · Summit scaffolds"
        : mountainSmithMarketDay
        ? "🔩 Iron market · Valley Smiths"
        : mountainTollDay
        ? "🪵 Toll day · Mountain bazaar"
        : mountainFinalPrepDay
        ? "🛤️ Final-order market · Road reopened"
        : mountainFinalSaleDay
        ? `🏔️ Last crossing · ${state.mountainLocation ? state.mountainLocation[0].toUpperCase() + state.mountainLocation.slice(1) : "Choose a market"}`
        : caravanTenderOfferDay
        ? "📜 Festival tenders · select a contract"
        : caravanTenderPrepDay
        ? `🐪 Tender supplies · market day ${state.day}`
        : caravanFestivalDay
        ? "🎉 Opening night · local markets"
        : isCapitalFinalCatchDay()
        ? "🐟 Final catch · Docks"
        : isCapitalFishExpiryDay()
        ? `🐟 Fish deadline · ${state.capitalLocation === "capital" ? "Capital" : "Docks"}`
        : isCapitalBridgeOfferDay()
        ? "🌉 Warehouse squeeze · Bridge builders"
        : isCapitalBridgeSettlementDay()
        ? "🌉 Bridge order settlement · Capital Exchange"
        : isCapitalConvoyDay()
        ? "🚚 Merchant convoy · Capital Exchange"
        : isCapitalCommissionLevel() && state.day === 1
        ? "🚢 Capital commission · Docks"
        : isCapitalCommissionLevel()
        ? `🏛️ Capital Exchange · Phase ${state.level * 6 + state.day}`
        : harborFleetOrderDay
        ? `🐟 Fish & 🌾 grain market · Day ${state.day}`
        : harborDepartureDay
        ? "🚢 Final ship orders · Departure day"
        : `${product.emoji} ${product.item[0].toUpperCase()}${product.item.slice(1)} market · Day ${state.day}`;
      el.eventIcon.textContent = event[0];
      el.eventTitle.textContent = event[1];
      el.eventCopy.textContent = event[2];
      el.buyPrice.innerHTML = mountainSmithMarketDay || mountainFinalSaleDay
        ? "— <small>no new supply</small>"
        : `${p.buy} <small>coins / ${singularUnit(product.unit)}</small>`;
      el.sellPrice.innerHTML = timberDay
        ? "— <small>no fair buyers yet</small>"
        : `${p.sell} <small>coins / ${singularUnit(sellProduct.unit)}</small>`;
      el.contractPrice.innerHTML = mountainFinalPrepDay
        ? `${mountainNormalFare} <small>coins per trip</small>`
        : mountainFinalSaleDay
        ? `${mountainNormalFare} <small>coins per crossing</small>`
        : mountainTollDay
        ? `${mountainTravelCost} <small>one-day toll</small>`
        : mountainSmithMarketDay
        ? `${mountainTravelCost} <small>coins to cross tomorrow</small>`
        : timberDay
        ? "— <small>not posted</small>"
        : harborSupperDay
        ? "— <small>details tomorrow</small>"
        : harborDepartureDay
        ? `${harborGrainOrder.price} <small>coins / sack</small>`
        : villageFairDay
        ? "— <small>final sales only</small>"
        : `${p.contract} <small>coins / ${singularUnit(product.unit)}</small>`;
      el.sellPriceLabel.textContent = bakingDay ? "Bakery buys from you" : timberDay ? "Fair buyers" : stallRepairDay || fairPrepDay ? "Carpenter pays" : villageFairDay ? "Food vendors pay" : harborSupperDay ? "Harbor Inn pays" : pierRepairsDay ? "Dock crews pay" : harborDepartureDay ? "Fish ship pays today" : mountainScaffoldsDay ? "Builders pay today" : mountainSmithMarketDay ? "Valley Smiths pay today" : mountainTollDay ? "Mountain bazaar pays today" : mountainFinalSaleDay ? "Valley Smiths pay today" : "Bazaar buys from you";
      el.contractPriceLabel.textContent = mountainFinalPrepDay ? "Restored travel fare" : mountainFinalSaleDay ? "Fare per crossing" : mountainTollDay ? "Temporary road toll" : mountainSmithMarketDay ? "Tomorrow's road cost" : bakingDay ? "Bakery pays today" : timberDay ? "Carpenter's order" : stallRepairDay ? "Bakery's second order pays" : fairPrepDay ? "Food vendors order pays" : villageFairDay ? "No next order" : harborSupperDay ? "Dock crew purchase" : harborFleetOrderDay ? "Fish ship pays tomorrow" : harborDepartureDay ? "Grain ship pays today" : isMountainDepotDay() ? "Summit pays tomorrow" : mountainScaffoldsDay ? "Valley Smiths pay tomorrow" : "Customer order pays";
      el.supplierLabel.textContent = timberDay || harborSupperDay
        ? "Sawmill sells to you"
        : isMountainDepotDay() ? "Valley depot sells to you"
        : mountainScaffoldsDay ? "Summit miners sell to you"
        : mountainSmithMarketDay ? "No supplier today"
        : mountainTollDay ? "Mountain suppliers sell to you"
        : mountainFinalPrepDay ? "Mountain traders sell to you"
        : mountainFinalSaleDay ? "No supplier today"
        : harborStormDay ? "Limited storm fish supply"
          : state.level === 0 ? "Farmers sell to you"
            : state.level === 1 ? "Fishing boats sell to you" : "Suppliers sell to you";
      el.buyHeading.textContent = mountainFinalPrepDay
        ? "Buy iron for the Valley Smiths"
        : harborStormDay
        ? "Buy fish from limited storm stocks"
        : `Buy ${product.item} from ${timberDay || harborSupperDay ? "the sawmill" : isMountainDepotDay() ? "the valley depot" : mountainScaffoldsDay ? "the summit miners" : state.level === 1 ? "fishing boats" : "suppliers"}`;
      el.buyButton.textContent = `Buy ${product.item}`;
      el.buyInputLabel.textContent = `${product.unit[0].toUpperCase()}${product.unit.slice(1)} to buy`;
      el.buyUnit.textContent = product.unit;
      el.buyAfford.textContent = `You can buy ${maxBuy()}`;
      const grainOrder = currentGrainOrder();
      el.grainBuyBox.hidden = !harborFleetOrderDay && !mountainFinalPrepDay;
      el.grainBuyHeading.textContent = mountainFinalPrepDay
        ? `Buy grain for the Summit order at ${grainOrder.buyPrice} coins per sack`
        : `Buy grain for ${harborGrainOrder.buyer.toLowerCase()} at ${harborGrainOrder.buyPrice} coins per sack`;
      el.grainBuyInputLabel.textContent = "Sacks of grain to buy";
      el.grainBuyUnit.textContent = grainOrder.unit;
      el.grainBuyAfford.textContent = `You can buy ${maxGrainBuy()}`;
      el.grainBuyInput.max = String(maxGrainBuy());
      el.grainBuyButton.disabled = state.locked || maxGrainBuy() < 1;
      el.caravanTenderPanel.hidden = !caravanTenderPrepDay && !caravanFestivalDay;
      el.caravanTenderHeading.textContent = selectedCaravanTender
        ? `${selectedCaravanTender.name} festival tender`
        : "Choose a festival tender";
      el.caravanTenderChoiceControls.hidden = Boolean(selectedCaravanTender);
      el.caravanTenders.forEach((button) => {
        button.disabled = state.locked;
      });
      if (!selectedCaravanTender) {
        el.caravanTenderStatus.textContent = "Selection required";
        el.caravanTenderCopy.textContent = "Select one contract now. It locks for delivery on Phase 24; buy its required goods during the intervening market days.";
      } else if (caravanFestivalDay && state.caravanTenderStatus === "fulfilled") {
        el.caravanTenderStatus.textContent = `Fulfilled · ${state.caravanTenderPayout} coins`;
        el.caravanTenderCopy.textContent = `${selectedCaravanTender.buyer} received the required goods. The tender payout was added to your coins; the spice delivery goal is unchanged.`;
      } else if (caravanFestivalDay && state.caravanTenderStatus === "missed") {
        el.caravanTenderStatus.textContent = "Not fulfilled";
        el.caravanTenderCopy.textContent = `The tender was missed. Still needed: ${state.caravanTenderMissing.join(", ")}. No tender payout was awarded; the spice delivery goal is unchanged.`;
      } else {
        el.caravanTenderStatus.textContent = "Locked · due Phase 24";
        el.caravanTenderCopy.textContent = `Collect all required goods for the ${selectedCaravanTender.name.toLowerCase()} during Phases 19–23. Items share the 12-slot warehouse.`;
      }
      el.caravanTenderGoods.forEach((controls, index) => {
        const good = caravanTenderGoods[index];
        const requirement = selectedCaravanTender && selectedCaravanTender.goods.find((entry) => entry.goodId === good.id);
        const buyLimit = maxCaravanTenderGoodBuy(good);
        controls.box.hidden = !caravanTenderPrepDay || !requirement;
        controls.heading.textContent = `Buy ${good.displayName} · ${caravanTenderGoodBuyPrice(good)} coins each`;
        controls.progress.textContent = `${currentProductStock(good)} / ${requirement ? requirement.quantity : 0} ${good.unit} held`;
        controls.limit.textContent = `You can buy ${buyLimit}`;
        controls.input.max = String(buyLimit);
        controls.button.textContent = `Buy ${good.displayName}`;
        controls.button.disabled = state.locked || buyLimit < 1;
      });
      el.capitalCommissionPanel.hidden = !isCapitalCommissionLevel();
      const capitalBridgeOrderActive = isCapitalBridgeOfferDay() || isCapitalBridgeSettlementDay();
      el.capitalCommissionSummary.hidden = !isCapitalCommissionLevel() || capitalBridgeOrderActive;
      el.standardOrderSummary.hidden = isCapitalCommissionLevel();
      el.capitalCommissionStatus.textContent = state.capitalCommissionStatus === "posted"
        ? "Payment pending announcement"
        : state.capitalCommissionStatus;
      el.capitalCommissionGoods.forEach((controls, index) => {
        const good = capitalCommissionGoods[index];
        const buyLimit = maxCapitalCommissionGoodBuy(good);
        const carried = currentProductStock(good);
        const held = carried + (good.id === "fish" ? state.capitalFishDelivered : 0);
        controls.box.hidden = !isCapitalCommissionLevel()
          || (good.id === "fish" && (!isCapitalFinalCatchDay() || state.capitalLocation !== "docks"));
        controls.heading.textContent = `${good.market} market · ${capitalCommissionGoodBuyPrice(good)} coins per ${singularUnit(good.unit)}`;
        controls.progress.textContent = good.id === "fish"
          ? `${state.capitalFishDelivered} delivered · ${carried} carried · ${Math.max(0, good.quantity - held)} needed`
          : `${held} held · ${Math.max(0, good.quantity - held)} needed for commission`;
        controls.limit.textContent = good.id === "fish"
          ? `${buyLimit} crates available at the docks`
          : `You can buy ${buyLimit}`;
        controls.input.max = String(buyLimit);
        controls.button.textContent = `Buy ${good.displayName}`;
        controls.button.disabled = state.locked || buyLimit < 1;
      });
      const capitalFishHeld = capitalFishStock();
      const capitalFishActionsNeeded = (state.capitalLocation === "docks" ? capitalTravelActions : 0)
        + (state.capitalFishDelivered < capitalCommissionGoods.find((good) => good.id === "fish").quantity ? capitalDeliveryActions : 0);
      el.capitalFishRoutePanel.hidden = !isCapitalFishRouteDay();
      el.capitalFishRouteLocation.textContent = state.capitalLocation === "capital" ? "Capital" : "Docks";
      el.capitalFishRouteCopy.textContent = `Fare: ${capitalRouteFare} coins. Fish expires at the end of Phase ${capitalFishExpiryPhase}. Travel takes ${capitalTravelActions} action and delivery takes ${capitalDeliveryActions}; ${capitalFishActionsNeeded} ${capitalFishActionsNeeded === 1 ? "action is" : "actions are"} needed, with ${capitalRouteActions} available and ${state.capitalRouteActionsRemaining} remaining. You have ${capitalFishHeld} fresh crates carried and ${state.capitalFishDelivered} delivered; the commission needs ${capitalCommissionGoods.find((good) => good.id === "fish").quantity}.`;
      el.capitalFishTravelButton.hidden = state.capitalLocation !== "docks";
      el.capitalFishTravelButton.disabled = state.locked
        || state.capitalRouteActionsRemaining < capitalTravelActions
        || state.cash < capitalRouteFare
        || capitalFishHeld < capitalCommissionGoods.find((good) => good.id === "fish").quantity;
      el.capitalFishDeliverButton.hidden = state.capitalLocation !== "capital" || state.capitalFishDelivered > 0;
      el.capitalFishDeliverButton.disabled = state.locked
        || state.capitalRouteActionsRemaining < capitalDeliveryActions
        || capitalFishHeld < capitalCommissionGoods.find((good) => good.id === "fish").quantity;
      const capitalGrainGood = capitalCommissionGoods.find((good) => good.id === "grain");
      const capitalGrainSellLimit = maxCapitalGrainSell();
      el.capitalGrainSaleBox.hidden = !isCapitalConvoyDay();
      el.capitalGrainSaleStock.textContent = `${currentProductStock(capitalGrainGood)} available · bakers want ${state.capitalGrainBuyerDemandRemaining} more`;
      el.capitalGrainSaleInput.max = String(capitalGrainSellLimit);
      el.capitalGrainSaleButton.disabled = state.locked || capitalGrainSellLimit < 1;
      el.capitalGrainSaleProfit.textContent = capitalGrainSellLimit > 0
        ? `Profit estimate: ${unitProfitDescription(
          previewCosts(Math.min(positiveInteger(el.capitalGrainSaleInput) || 1, capitalGrainSellLimit), capitalGrainGood),
          capitalBakerGrainPrice,
          capitalGrainGood.unit
        )}`
        : "Profit estimate: —";
      const capitalBridgeTimberHeld = currentProductStock(capitalBridgeOrder);
      const capitalBridgeTimberBuyLimit = maxCapitalBridgeTimberBuy();
      el.capitalBridgeOrderPanel.hidden = !capitalBridgeOrderActive;
      el.capitalBridgeTimberBox.hidden = !isCapitalBridgeOfferDay();
      el.capitalBridgeTimberProgress.textContent = `${capitalBridgeTimberHeld} / ${capitalBridgeOrder.quantity} boards held`;
      el.capitalBridgeTimberLimit.textContent = `You can buy ${capitalBridgeTimberBuyLimit} boards`;
      el.capitalBridgeTimberInput.max = String(capitalBridgeTimberBuyLimit);
      el.capitalBridgeTimberButton.disabled = state.locked || capitalBridgeTimberBuyLimit < 1;
      el.capitalBridgeOrderStatus.textContent = isCapitalBridgeOfferDay()
        ? "Posted · due Phase 28"
        : state.capitalBridgeOrderStatus === "fulfilled"
        ? `Fulfilled · ${state.capitalBridgeOrderPayout} coins`
        : `Missed · ${quantityWithUnit(state.capitalBridgeOrderMissing, capitalBridgeOrder.unit)} short`;
      el.capitalBridgeOrderCopy.textContent = isCapitalBridgeOfferDay()
        ? `Buy ${capitalBridgeOrder.quantity} boards at ${capitalBridgeOrder.buyPrice} coins each. If all are held when Phase 28 opens, the builders pay ${capitalBridgeOrder.price} coins each (${capitalBridgeOrder.quantity * capitalBridgeOrder.price} total, ${capitalBridgeOrder.quantity * (capitalBridgeOrder.price - capitalBridgeOrder.buyPrice)} profit). The commission needs 9 slots; both orders need 14, but your warehouse holds 12.`
        : state.capitalBridgeOrderStatus === "fulfilled"
        ? `All ${capitalBridgeOrder.quantity} boards were held when Phase 28 opened. The builders paid ${state.capitalBridgeOrderPayout} coins.`
        : `The builders' order was missed by ${quantityWithUnit(state.capitalBridgeOrderMissing, capitalBridgeOrder.unit)}. No payout was made; any timber held remains in your warehouse.`;
      el.capitalBridgeOrderSummary.hidden = !capitalBridgeOrderActive;
      el.capitalBridgeOrderSummary.textContent = isCapitalBridgeOfferDay()
        ? `${capitalBridgeOrder.quantity} boards · ${capitalBridgeOrder.buyPrice} cost / ${capitalBridgeOrder.price} payout each`
        : state.capitalBridgeOrderStatus === "fulfilled"
        ? `Fulfilled · ${state.capitalBridgeOrderPayout} coins`
        : `Missed · ${quantityWithUnit(state.capitalBridgeOrderMissing, capitalBridgeOrder.unit)} short`;
      const timberGood = caravanTenderGood("timber");
      const timberSaleLimit = maxCaravanTimberSell();
      el.caravanTimberSaleBox.hidden = !caravanStageExpressionDay || !selectedCaravanTender || selectedCaravanTender.id !== "stageCrew";
      el.caravanTimberSaleStock.textContent = `${currentProductStock(timberGood)} available · buyers want ${state.caravanTimberBuyerDemandRemaining} more`;
      el.caravanTimberSaleButton.disabled = state.locked || timberSaleLimit < 1;
      el.caravanTimberSaleInput.max = String(timberSaleLimit);
      el.caravanTimberSaleProfit.textContent = timberSaleLimit > 0
        ? `Profit estimate: ${unitProfitDescription(previewCosts(timberSaleLimit, timberGood), 11, timberGood.unit)}`
        : "Profit estimate: —";
      const grainGood = caravanTenderGood("grain");
      const grainSaleLimit = maxCaravanGrainSell();
      el.caravanGrainSaleBox.hidden = !caravanExtraTablesDay || !selectedCaravanTender || selectedCaravanTender.id !== "banquet";
      el.caravanGrainSaleStock.textContent = `${currentProductStock(grainGood)} available · inns want ${state.caravanGrainBuyerDemandRemaining} more`;
      el.caravanGrainSaleButton.disabled = state.locked || grainSaleLimit < 1;
      el.caravanGrainSaleInput.max = String(grainSaleLimit);
      el.caravanGrainSaleProfit.textContent = grainSaleLimit > 0
        ? `Profit estimate: ${unitProfitDescription(previewCosts(grainSaleLimit, grainGood), 6, grainGood.unit)}`
        : "Profit estimate: —";
      const finalTenderNeeds = caravanFleetDay ? caravanTenderShortfalls() : [];
      const missingTenderSlots = finalTenderNeeds.reduce((total, entry) => total + entry.quantity, 0);
      const missingTenderCost = finalTenderNeeds.reduce((total, entry) => total + entry.quantity * entry.unitPrice, 0);
      const cashAfterTenderPurchase = state.cash - missingTenderCost;
      const availableWarehouseSlots = currentLevel().capacity - state.stock;
      el.caravanFinalSuppliesBox.hidden = !caravanFleetDay;
      el.caravanFinalSuppliesNeeded.textContent = finalTenderNeeds.length
        ? `Still needed: ${finalTenderNeeds.map((entry) => `${quantityWithUnit(entry.quantity, entry.good.unit)} of ${entry.good.displayName.toLowerCase()}`).join(" and ")}.`
        : "You already hold every item required for your selected tender.";
      el.caravanFinalSuppliesCash.textContent = cashAfterTenderPurchase >= 0
        ? `Buying all missing goods costs ${missingTenderCost} coins; cash remaining: ${cashAfterTenderPurchase} coins.`
        : `Buying all missing goods costs ${missingTenderCost} coins; projected balance: ${formatSignedCoins(cashAfterTenderPurchase)} coins (short ${Math.abs(cashAfterTenderPurchase)} coins).`;
      el.caravanFinalSuppliesSpace.textContent = `Warehouse space needed: ${missingTenderSlots} slots; available: ${availableWarehouseSlots}.`;
      el.buyBox.hidden = harborDepartureDay || mountainSmithMarketDay || mountainFinalSaleDay;
      el.grainOrderSummary.hidden = !harborFleetOrderDay && !harborDepartureDay && !mountainFinalPrepDay && !mountainFinalSaleDay;
      el.grainOrderQuantity.textContent = harborDepartureDay || mountainFinalSaleDay
        ? state.grainBuyerDemandRemaining
        : grainOrder.quantity;
      el.grainOrderUnit.textContent = grainOrder.unit;
      el.grainOrderRate.textContent = grainOrder.price;
      el.grainSellBox.hidden = !harborDepartureDay && !mountainFinalSaleDay;
      el.grainSellHeading.textContent = mountainFinalSaleDay
        ? "Sell grain to the Summit"
        : "Sell grain to the grain ship";
      el.grainSellButton.textContent = mountainFinalSaleDay ? "Sell to Summit" : "Sell to grain ship";
      el.grainSellUnit.textContent = grainOrder.unit;
      el.grainSellInputLabel.textContent = "Sacks of grain to sell";
      el.grainSellStock.textContent = mountainFinalSaleDay && state.mountainLocation !== "summit"
        ? "Requires Summit"
        : `${maxGrainSell()} available`;
      el.grainSellInput.max = String(maxGrainSell());
      el.grainSellButton.disabled = state.locked || maxGrainSell() < 1;
      el.grainSaleProfit.textContent = `Profit estimate: ${unitProfitDescription(
        previewCosts(Math.min(positiveInteger(el.grainSellInput) || 1, maxGrainSell()), grainOrder),
        grainOrder.price,
        grainOrder.unit
      ) || "—"}`;
      el.grainBuyerDemand.hidden = !harborDepartureDay && !mountainFinalSaleDay;
      el.grainBuyerDemand.textContent = `${mountainFinalSaleDay ? "Summit grain" : "Grain ship"} demand remaining: ${quantityWithUnit(state.grainBuyerDemandRemaining, grainOrder.unit)}`;
      el.sellHeading.textContent = timberDay
        ? "Hold boards for the fair"
        : bakingDay ? `Sell ${sellProduct.item} to the bakery`
          : mountainScaffoldsDay ? "Sell timber to the builders"
          : mountainSmithMarketDay ? "Sell iron to the Valley Smiths"
            : mountainTollDay ? "Sell boards to the mountain bazaar"
            : mountainFinalSaleDay ? "Sell iron to the Valley Smiths"
          : stallRepairDay || fairPrepDay ? "Sell boards to the carpenter"
            : villageFairDay ? "Sell grain to food vendors"
            : harborSupperDay ? "Sell fish to the Harbor Inn"
            : pierRepairsDay ? "Sell boards to the dock crews"
            : harborDepartureDay ? "Sell fish to the fish ship"
            : `Sell ${sellProduct.item} at the bazaar`;
      el.sellButton.textContent = bakingDay
        ? "Sell to bakery"
        : mountainScaffoldsDay ? "Sell to builders"
        : mountainSmithMarketDay ? "Sell to Valley Smiths"
        : mountainTollDay ? "Sell locally"
        : mountainFinalSaleDay ? "Sell to Valley Smiths"
        : stallRepairDay || fairPrepDay ? "Sell boards"
          : villageFairDay ? "Sell to food vendors"
            : harborSupperDay ? "Sell to Harbor Inn"
            : pierRepairsDay ? "Sell boards"
            : harborDepartureDay ? "Sell to fish ship"
            : `Sell ${sellProduct.item}`;
      el.sellInputLabel.textContent = `${sellProduct.unit[0].toUpperCase()}${sellProduct.unit.slice(1)} to sell`;
      el.sellUnit.textContent = sellProduct.unit;
      el.sellStock.textContent = mountainFinalSaleDay && state.mountainLocation !== "valley"
        ? "Requires Valley"
        : `${maxSell()} available`;
      el.buyButton.disabled = state.locked || maxBuy() < 1;
      el.sellButton.disabled = state.locked || maxSell() < 1 || p.sell < 1;
      el.buyInput.max = String(maxBuy());
      el.sellInput.max = String(maxSell());
      el.saleProfit.textContent = timberDay
        ? "No buyer orders for boards have been posted yet."
        : `Profit estimate: ${unitProfitDescription(
        previewCosts(Math.min(positiveInteger(el.sellInput) || 1, maxSell()), sellProduct),
        p.sell,
        sellProduct.unit
      ) || "—"}`;
      el.buyerDemand.hidden = !bakingDay && !stallRepairDay && !fairPrepDay && !villageFairDay && !harborSupperDay && !pierRepairsDay && !harborDepartureDay && !mountainScaffoldsDay && !mountainSmithMarketDay && !mountainTollDay && !mountainFinalSaleDay;
      el.buyerDemand.textContent = `${stallRepairDay || fairPrepDay ? "Carpenter" : villageFairDay ? "Food vendor" : harborSupperDay ? "Harbor Inn" : pierRepairsDay ? "Dock crew" : harborDepartureDay ? "Fish ship" : mountainScaffoldsDay ? "Builders" : mountainSmithMarketDay || mountainFinalSaleDay ? "Valley Smiths" : mountainTollDay ? "Mountain bazaar" : "Bakery"} demand remaining: ${quantityWithUnit(state.buyerDemandRemaining, sellProduct.unit)}`;
      el.festivalGoods.forEach((controls, index) => {
        const good = caravanFestivalGoods[index];
        const buyLimit = maxFestivalGoodBuy(good);
        const sellLimit = maxFestivalGoodSell(good);
        controls.box.hidden = !caravanFestivalDay;
        controls.heading.textContent = `${good.displayName} · ${good.buyPrice} to buy / ${good.sellPrice} to sell per piece`;
        controls.buyLimit.textContent = `You can buy ${buyLimit}`;
        controls.buyInput.max = String(buyLimit);
        controls.buyButton.textContent = `Buy ${good.name} · ${good.buyPrice} coins each`;
        controls.buyButton.disabled = state.locked || buyLimit < 1;
        controls.sellLimit.textContent = `${sellLimit} available`;
        controls.sellInput.max = String(sellLimit);
        controls.sellButton.textContent = `Sell ${good.name} · ${good.sellPrice} coins each`;
        controls.sellButton.disabled = state.locked || sellLimit < 1;
        controls.profit.textContent = `Profit estimate: ${unitProfitDescription(
          previewCosts(Math.min(positiveInteger(controls.sellInput) || 1, sellLimit), good),
          good.sellPrice,
          good.unit
        ) || "—"}`;
        controls.demand.textContent = `${good.buyer} demand remaining: ${quantityWithUnit(state.festivalBuyerDemandRemaining[good.id], good.unit)}`;
      });
      el.orderKicker.textContent = timberDay
        ? "Fair preparations"
        : caravanTenderOfferDay ? "Festival tenders"
        : caravanFestivalDay ? "Opening night"
        : isCapitalFinalCatchDay() ? "Fresh fish · due Phase 30"
        : isCapitalFishExpiryDay() ? "Fresh fish · final delivery"
        : isCapitalBridgeOfferDay() ? "Bridge builders · due tomorrow"
        : isCapitalBridgeSettlementDay() ? "Bridge builders · settlement"
        : isCapitalConvoyDay() ? "Merchant convoy · capital bakers"
        : isCapitalCommissionLevel() ? "Capital commission · due Phase 30"
        : mountainFinalPrepDay ? "Tomorrow's final orders"
        : mountainFinalSaleDay ? "Final orders before close"
        : mountainTollDay ? "Today's local trading opportunity"
        : mountainSmithMarketDay ? "Today's Valley Smiths demand"
        : mountainScaffoldsDay ? "Tomorrow's Valley Smiths order"
        : harborFleetOrderDay ? "Tomorrow's ship orders"
        : harborDepartureDay ? "Orders before the fleet sails"
        : harborSupperDay ? "Today's supper demand"
        : pierRepairsDay ? "Today's pier-repair demand"
        : villageFairDay ? "Today's fair demand"
        : fairPrepDay ? "Tomorrow's grain order"
          : bakingDay || stallRepairDay ? "Today's buyer demand"
            : "Tomorrow's order";
      el.orderQuantity.textContent = timberDay
        ? "—"
        : bakingDay || stallRepairDay || villageFairDay || harborSupperDay || pierRepairsDay || harborDepartureDay || mountainSmithMarketDay || mountainTollDay || mountainFinalSaleDay
          ? state.buyerDemandRemaining
          : mountainFinalPrepDay ? mountainIronOrder.quantity : level.order;
      el.orderRate.textContent = timberDay
        ? "—"
        : mountainFinalPrepDay ? mountainIronOrder.price
        : bakingDay || stallRepairDay || villageFairDay || harborSupperDay || pierRepairsDay || harborDepartureDay || mountainSmithMarketDay || mountainTollDay || mountainFinalSaleDay
          ? p.sell
          : p.contract;
      el.orderUnit.textContent = fairPrepDay || mountainScaffoldsDay || mountainFinalPrepDay ? product.unit : sellProduct.unit;
      el.orderUnitRate.textContent = singularUnit(fairPrepDay || mountainScaffoldsDay || mountainFinalPrepDay ? product.unit : sellProduct.unit);
      el.orderIcon.textContent = harborFleetOrderDay || harborDepartureDay ? "🚢" : mountainScaffoldsDay || mountainSmithMarketDay || mountainFinalPrepDay ? "⚒️" : mountainTollDay ? "🛒" : mountainFinalSaleDay ? "🏔️" : isCapitalFinalCatchDay() || isCapitalFishExpiryDay() ? "🐟" : isCapitalBridgeOfferDay() || isCapitalBridgeSettlementDay() ? "🌉" : isCapitalCommissionLevel() ? "📜" : "🥖";
      el.placeName.textContent = isCapitalBridgeOfferDay() || isCapitalBridgeSettlementDay()
        ? capitalBridgeOrder.buyer
        : timberDay
        ? "Upcoming market fair"
        : stallRepairDay ? "Stall repairs"
          : mountainFinalPrepDay || mountainFinalSaleDay ? mountainIronOrder.buyer
          : mountainScaffoldsDay ? "Valley Smiths"
          : mountainSmithMarketDay ? "Valley Smiths"
          : mountainTollDay ? "Mountain bazaar"
          : pierRepairsDay ? "Dock crews"
          : harborFleetOrderDay || harborDepartureDay ? "Departing ships"
          : villageFairDay ? "Food vendors"
          : fairPrepDay ? "Food vendors"
            : isCapitalCommissionLevel() ? "Capital Exchange"
            : level.place;
      el.capitalCommissionSummary.textContent = isCapitalCommissionLevel()
        ? `4 sacks of grain · 3 pieces of cloth · 2 crates of fish (${state.capitalFishDelivered}/2 delivered) — payment pending announcement`
        : "";
      el.contractWrap.hidden = bakingDay || timberDay || villageFairDay || harborSupperDay || harborFleetOrderDay || harborDepartureDay || mountainSmithMarketDay || mountainTollDay || mountainFinalPrepDay || mountainFinalSaleDay || isCapitalCommissionLevel();
      el.contractLabel.textContent = mountainScaffoldsDay
        ? "Reserve iron for the Valley Smiths"
        : stallRepairDay
        ? "Reserve grain for second delivery"
        : fairPrepDay ? "Fill tomorrow's grain order"
          : "Fill the customer order";
      el.contractInput.max = String(maxCommit);
      el.contractLimit.textContent = `up to ${maxCommit}`;
      el.place.textContent = isCapitalFinalCatchDay()
        ? `The docks have ${capitalFishLandingSupply} crates of fresh fish at ${capitalCommissionGoodBuyPrice(capitalCommissionGoods.find((good) => good.id === "fish"))} coins each. Carry ${capitalCommissionGoods.find((good) => good.id === "fish").quantity} crates to the capital for the Phase 30 commission before the fish expires.`
        : isCapitalFishExpiryDay()
        ? `The fish expires at the end of Phase ${capitalFishExpiryPhase}. The docks-to-capital fare is ${capitalRouteFare} coins; travel and commission delivery take ${capitalTravelActions + capitalDeliveryActions} actions total.`
        : isCapitalBridgeOfferDay()
        ? `Bridge builders need ${capitalBridgeOrder.quantity} boards tomorrow. Suppliers charge ${capitalBridgeOrder.buyPrice} coins per board; the builders pay ${capitalBridgeOrder.price}, for a total potential profit of ${capitalBridgeOrder.quantity * (capitalBridgeOrder.price - capitalBridgeOrder.buyPrice)} coins.`
        : isCapitalBridgeSettlementDay()
        ? state.capitalBridgeOrderStatus === "fulfilled"
          ? `The bridge builders accepted all ${capitalBridgeOrder.quantity} boards and paid ${state.capitalBridgeOrderPayout} coins.`
          : `The bridge order was incomplete by ${quantityWithUnit(state.capitalBridgeOrderMissing, capitalBridgeOrder.unit)}. It paid nothing; unaccepted timber remains in your warehouse.`
        : mountainSmithMarketDay
        ? `Valley Smiths buy up to ${level.order} iron bars at ${p.sell} coins each. Pay the ${mountainTravelCost}-coin road cost tomorrow while crews clear the rockfall.`
        : mountainFinalPrepDay
        ? `Tomorrow, the Summit buys up to ${mountainGrainOrder.quantity} sacks at ${mountainGrainOrder.price} coins each and the Valley Smiths buy up to ${mountainIronOrder.quantity} bars at ${mountainIronOrder.price} coins each. Buy either or both goods today.`
        : mountainFinalSaleDay
        ? `The Summit pays ${mountainGrainOrder.price} coins per sack for up to ${state.grainBuyerDemandRemaining} sacks. The Valley Smiths pay ${mountainIronOrder.price} coins per bar for up to ${state.buyerDemandRemaining} bars. Start at either market; each sale and crossing uses one action. You have ${state.mountainActionsRemaining} ${state.mountainActionsRemaining === 1 ? "action" : "actions"} remaining. Crossings cost ${mountainNormalFare} coins.`
        : mountainTollDay
        ? `The one-day ${mountainTravelCost}-coin road toll is applied. The mountain bazaar buys up to ${mountainLocalDemand} boards at ${mountainLocalPrice} coins each, a modest profit for local trading.`
        : mountainScaffoldsDay
        ? `The Valley Smiths need up to ${level.order} iron bars tomorrow at ${p.contract} coins each. Summit miners sell discounted iron today; reserve bars for delivery. Builders buy timber today at ${p.sell} coins per board.`
        : timberDay
        ? "The carpenter is measuring stalls for the upcoming market fair. Store discounted boards now; the buyer's price and demand will be posted in the next phase."
        : isCapitalCommissionLevel()
        ? "The Capital Exchange requires all three listed goods by Phase 30. Its payment is not set yet; the commission terms will be updated when announced. Both the docks and capital markets are available without travel costs."
        : bakingDay
        ? `The bakery pays ${p.sell} coins per sack for up to 6 sacks today. Sell directly from your warehouse to fill its remaining demand.`
        : harborSupperDay
        ? `The Harbor Inn pays a premium of ${p.sell} coins per crate for up to ${level.order} crates. Dock crews announce a timber purchase for tomorrow.`
        : pierRepairsDay
        ? `Dock crews pay ${p.sell} coins per board for up to 4 boards. Fishing boats are still unloading today's catch; the storm keeps them ashore tomorrow.`
        : harborStormDay
        ? `Fish costs ${p.buy} coins per crate today, with supply capped at ${currentLevel().order} crates. Sell your last usable fish or buy limited stock and reserve it for the fleet's return.`
        : harborFleetOrderDay
        ? `The fish ship orders up to ${level.order} crates at ${p.contract} coins each. The grain ship orders ${harborGrainOrder.quantity} sacks at ${harborGrainOrder.price} coins each. Buy and reserve each good separately for tomorrow.`
        : harborDepartureDay
        ? `The fish ship pays ${harborFishOrder.price} coins per crate for up to ${harborFishOrder.quantity}. The grain ship pays ${harborGrainOrder.price} coins per sack for up to ${harborGrainOrder.quantity}. Sell either or both before the ships depart.`
        : stallRepairDay
        ? `The carpenter pays ${p.sell} coins per board for up to 4 boards. ${level.place} also has a second grain order for tomorrow.`
        : fairPrepDay
        ? `Food vendors will buy up to ${level.order} sacks of grain tomorrow at ${p.contract} coins per sack. Carpenters still need up to 2 boards today at ${p.sell} coins each.`
        : villageFairDay
        ? `Food vendors buy grain at the advertised price of ${p.sell} coins per sack. Make your final sales and check whether you meet the ${level.cashGoal}-coin goal.`
        : `${level.place} needs ${product.item} for its morning trade. Choose how many ${product.unit} from your warehouse to promise.`;
      el.contractNote.textContent = mountainScaffoldsDay
        ? contractQty > 0
          ? `${quantityWithUnit(contractQty, product.unit)} reserved for the Valley Smiths tomorrow.`
          : `Buy discounted iron and reserve up to ${level.order} bars for the Valley Smiths tomorrow.`
        : stallRepairDay
        ? contractQty > 0
          ? `${quantityWithUnit(contractQty, product.unit)} reserved for the bakery's second delivery tomorrow.`
          : `Buy grain and reserve up to ${level.order} sacks for the bakery's second delivery tomorrow.`
        : fairPrepDay
        ? contractQty > 0
          ? `${quantityWithUnit(contractQty, product.unit)} reserved for the food vendors tomorrow.`
          : `Buy grain, then choose how many sacks to reserve for the food vendors tomorrow.`
        : maxCommit > 0
        ? `${quantityWithUnit(contractQty, product.unit)} reserved for tomorrow. Unreserved ${product.item} can still be sold at the bazaar.`
        : `Buy ${product.item} first, then choose how many ${product.unit} to reserve for tomorrow's order.`;
      el.goalCash.textContent = `${level.cashGoal} coins`;
      el.goalTitle.textContent = `${level.name} goal`;
      const progress = Math.min(100, (state.delivered / level.deliveryGoal) * 100);
      el.goalProgress.style.width = `${progress}%`;
      el.goalBar.setAttribute("aria-valuenow", String(Math.min(state.delivered, level.deliveryGoal)));
      el.goalBar.setAttribute("aria-valuemax", String(level.deliveryGoal));
      el.goalHint.textContent = state.level === 2
        ? `Deliver ${level.deliveryGoal} ${deliveryUnit} across the Mountain Pass and finish with at least ${level.cashGoal} coins to unlock the next market.`
        : `Deliver ${level.deliveryGoal} ${deliveryUnit} to the ${level.place.toLowerCase()} and finish with at least ${level.cashGoal} coins to unlock the next market.`;
      el.mountainCrossingBox.hidden = !mountainFinalSaleDay;
      el.mountainActionsNote.textContent = state.mountainLocation
        ? `${state.mountainActionsRemaining} actions remaining`
        : `Choose a market · ${state.mountainActionsRemaining} actions`;
      el.mountainStartControls.hidden = Boolean(state.mountainLocation);
      el.mountainLocationControls.hidden = !state.mountainLocation;
      el.mountainLocationLabel.textContent = state.mountainLocation
        ? `Current market: ${state.mountainLocation[0].toUpperCase()}${state.mountainLocation.slice(1)}`
        : "";
      const nextMountainMarket = state.mountainLocation === "valley" ? "Summit" : "Valley";
      el.mountainCrossButton.textContent = `Cross to ${nextMountainMarket} · ${mountainNormalFare} coins · 1 action`;
      el.mountainCrossButton.disabled = state.locked || state.mountainActionsRemaining < 1 || state.cash < mountainNormalFare;
      el.startValley.disabled = state.locked;
      el.startSummit.disabled = state.locked;
      el.endDay.disabled = state.locked
        || (mountainFinalSaleDay && !state.mountainLocation)
        || (caravanTenderOfferDay && !state.caravanTenderId);
      el.endDay.innerHTML = mountainSmithMarketDay
        ? `Pay ${mountainTravelCost}-coin road cost &amp; continue <span aria-hidden="true">→</span>`
        : mountainTollDay || mountainFinalPrepDay
        ? `Pay ${mountainNormalFare}-coin fare &amp; continue <span aria-hidden="true">→</span>`
        : timberDay
        ? `Continue to market fair <span aria-hidden="true">→</span>`
        : harborDepartureDay
        ? `Ships sail &amp; check goal <span aria-hidden="true">→</span>`
        : villageFairDay
        ? `Finish fair &amp; check goal <span aria-hidden="true">→</span>`
        : state.day === 6
        ? `Finish level &amp; deliver order <span aria-hidden="true">→</span>`
        : `End day &amp; deliver order <span aria-hidden="true">→</span>`;
      renderLog();
      renderLevels();
    }

    function addLog(message, amount) {
      state.log.unshift({ message, amount });
      state.log = state.log.slice(0, 12);
    }

    function renderLog() {
      if (!state.log.length) {
        el.log.innerHTML = '<p class="log-empty">Your trades and deliveries will appear here.</p>';
        return;
      }
      el.log.replaceChildren(...state.log.map((entry) => {
        const row = document.createElement("div");
        row.className = "log-entry";
        const message = document.createElement("span");
        message.textContent = entry.message;
        const amount = document.createElement("span");
        amount.textContent = entry.amount;
        row.append(message, amount);
        return row;
      }));
    }

    function renderLevels() {
      el.levelList.replaceChildren(...levels.map((level, index) => {
        const badge = document.createElement("div");
        badge.className = "level-dot";
        if (state.completedLevels.includes(index)) badge.classList.add("complete");
        else if (index === state.level) badge.classList.add("current");
        badge.textContent = state.completedLevels.includes(index) ? "✓" : String(index + 1);
        badge.setAttribute("aria-label", `Level ${index + 1}: ${level.name}${state.completedLevels.includes(index) ? ", complete" : index === state.level ? ", current" : ", locked"}`);
        return badge;
      }));
      el.levelCaption.textContent = `${currentLevel().name} · ${state.completedLevels.length} of 5 complete`;
    }

    function showToast(message) {
      el.toast.textContent = message;
      el.toast.classList.add("show");
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => el.toast.classList.remove("show"), 2300);
    }

    function positiveInteger(input) {
      const quantity = Number(input.value);
      return Number.isSafeInteger(quantity) && quantity > 0 ? quantity : 0;
    }

    function buy() {
      const quantity = positiveInteger(el.buyInput);
      const limit = maxBuy();
      const product = currentProduct();
      if (quantity < 1 || quantity > limit) {
        showToast(`Choose between 1 and ${limit} ${product.unit}.`);
        return;
      }
      const unitCost = prices().buy;
      const total = quantity * unitCost;
      state.cash -= total;
      state.stock += quantity;
      state.inventoryLots.push({ quantity, unitCost, item: product.item, unit: product.unit });
      const description = product.item === product.unit
        ? quantityWithUnit(quantity, product.unit)
        : `${quantityWithUnit(quantity, product.unit)} of ${product.item}`;
      addLog(`Bought ${description}`, `−${total} coins`);
      el.buyInput.value = "1";
      if (Number(el.contractInput.value) === 0) el.contractInput.value = String(maxContract());
      render();
      showToast(`Bought ${quantityWithUnit(quantity, product.unit)} for ${total} coins.`);
    }

    function buyGrain() {
      const quantity = positiveInteger(el.grainBuyInput);
      const limit = maxGrainBuy();
      const order = currentGrainOrder();
      if (quantity < 1 || quantity > limit) {
        showToast(`Choose between 1 and ${limit} ${order.unit}.`);
        return;
      }
      const total = quantity * order.buyPrice;
      state.cash -= total;
      state.stock += quantity;
      state.inventoryLots.push({
        quantity,
        unitCost: order.buyPrice,
        item: order.item,
        unit: order.unit
      });
      addLog(
        `Bought ${quantityWithUnit(quantity, order.unit)} of grain`,
        `−${total} coins`
      );
      el.grainBuyInput.value = "1";
      render();
      showToast(`Bought ${quantityWithUnit(quantity, order.unit)} of grain for ${total} coins.`);
    }

    function buyFestivalGood(good, controls) {
      const quantity = positiveInteger(controls.buyInput);
      const limit = maxFestivalGoodBuy(good);
      if (quantity < 1 || quantity > limit) {
        showToast(`Choose between 1 and ${limit} pieces of ${good.name}.`);
        return;
      }
      const total = quantity * good.buyPrice;
      state.cash -= total;
      state.stock += quantity;
      state.inventoryLots.push({
        quantity,
        unitCost: good.buyPrice,
        item: good.item,
        unit: good.unit
      });
      addLog(`Bought ${quantityWithUnit(quantity, good.unit)} of ${good.name}`, `−${total} coins`);
      controls.buyInput.value = "1";
      render();
      showToast(`Bought ${quantityWithUnit(quantity, good.unit)} of ${good.name} for ${total} coins.`);
    }

    function buyCaravanTenderGood(good, controls) {
      const quantity = positiveInteger(controls.input);
      const limit = maxCaravanTenderGoodBuy(good);
      if (quantity < 1 || quantity > limit) {
        showToast(`Choose between 1 and ${limit} ${good.unit} of ${good.displayName.toLowerCase()}.`);
        return;
      }
      const buyPrice = caravanTenderGoodBuyPrice(good);
      const total = quantity * buyPrice;
      state.cash -= total;
      state.stock += quantity;
      state.inventoryLots.push({
        quantity,
        unitCost: buyPrice,
        item: good.item,
        unit: good.unit
      });
      addLog(`Bought ${quantityWithUnit(quantity, good.unit)} of ${good.displayName.toLowerCase()} for the tender`, `−${total} coins`);
      controls.input.value = "1";
      render();
      showToast(`Bought ${quantityWithUnit(quantity, good.unit)} of ${good.displayName.toLowerCase()} for ${total} coins.`);
    }

    function buyCapitalCommissionGood(good, controls) {
      const quantity = positiveInteger(controls.input);
      const limit = maxCapitalCommissionGoodBuy(good);
      if (quantity < 1 || quantity > limit) {
        showToast(`Choose between 1 and ${limit} ${good.unit} of ${good.displayName}.`);
        return;
      }
      const unitCost = capitalCommissionGoodBuyPrice(good);
      const total = quantity * unitCost;
      state.cash -= total;
      state.stock += quantity;
      state.inventoryLots.push({
        quantity,
        unitCost,
        item: good.item,
        unit: good.unit
      });
      if (good.id === "fish") state.capitalFishBought += quantity;
      addLog(`Bought ${quantityWithUnit(quantity, good.unit)} of ${good.displayName} for the capital commission`, `−${total} coins`);
      controls.input.value = "1";
      render();
      showToast(`Bought ${quantityWithUnit(quantity, good.unit)} of ${good.displayName} for ${total} coins.`);
    }

    function buyCapitalBridgeTimber() {
      const quantity = positiveInteger(el.capitalBridgeTimberInput);
      const limit = maxCapitalBridgeTimberBuy();
      if (quantity < 1 || quantity > limit) {
        showToast(`Choose between 1 and ${limit} timber boards.`);
        return;
      }
      const total = quantity * capitalBridgeOrder.buyPrice;
      state.cash -= total;
      state.stock += quantity;
      state.inventoryLots.push({
        quantity,
        unitCost: capitalBridgeOrder.buyPrice,
        item: capitalBridgeOrder.item,
        unit: capitalBridgeOrder.unit
      });
      addLog(`Bought ${quantityWithUnit(quantity, capitalBridgeOrder.unit)} for the bridge builders' order`, `−${total} coins`);
      el.capitalBridgeTimberInput.value = "1";
      render();
      showToast(`Bought ${quantityWithUnit(quantity, capitalBridgeOrder.unit)} for ${total} coins.`);
    }

    function settleCapitalBridgeOrder() {
      const held = currentProductStock(capitalBridgeOrder);
      const missing = capitalBridgeOrder.quantity - held;
      if (missing > 0) {
        state.capitalBridgeOrderStatus = "missed";
        state.capitalBridgeOrderMissing = missing;
        addLog(`Missed the bridge builders' order`, `Missing ${quantityWithUnit(missing, capitalBridgeOrder.unit)}`);
        return;
      }
      const costs = consumeInventory(capitalBridgeOrder.quantity, capitalBridgeOrder);
      const payout = capitalBridgeOrder.quantity * capitalBridgeOrder.price;
      const profit = payout - costs.reduce((sum, cost) => sum + cost, 0);
      state.cash += payout;
      state.capitalBridgeOrderStatus = "fulfilled";
      state.capitalBridgeOrderPayout = payout;
      state.capitalBridgeOrderMissing = 0;
      addLog(
        `Fulfilled the bridge builders' order · profit ${formatSignedCoins(profit)} coins`,
        `${formatSignedCoins(payout)} coins`
      );
    }

    function sellCapitalGrain() {
      const good = capitalCommissionGoods.find((entry) => entry.id === "grain");
      const quantity = positiveInteger(el.capitalGrainSaleInput);
      const available = maxCapitalGrainSell();
      if (quantity < 1 || quantity > available) {
        showToast(`Only ${available} sacks of grain can be sold to the capital bakers.`);
        return;
      }
      const costs = consumeInventory(quantity, good);
      const total = quantity * capitalBakerGrainPrice;
      const profit = total - costs.reduce((sum, cost) => sum + cost, 0);
      state.cash += total;
      state.capitalGrainBuyerDemandRemaining -= quantity;
      addLog(
        `Sold ${quantityWithUnit(quantity, good.unit)} to capital bakers · profit ${unitProfitDescription(costs, capitalBakerGrainPrice, good.unit)}`,
        `${formatSignedCoins(total)} coins · ${formatSignedCoins(profit)} profit`
      );
      el.capitalGrainSaleInput.value = "1";
      render();
      showToast(`Sold ${quantityWithUnit(quantity, good.unit)} to capital bakers for ${total} coins.`);
    }

    function travelToCapitalForFish() {
      const requiredFish = capitalCommissionGoods.find((good) => good.id === "fish").quantity;
      if (!isCapitalFishRouteDay() || state.capitalLocation !== "docks") return;
      if (capitalFishStock() < requiredFish) {
        showToast(`Buy at least ${requiredFish} crates of fish before traveling.`);
        return;
      }
      if (state.capitalRouteActionsRemaining < capitalTravelActions) {
        showToast("You do not have an action left to travel.");
        return;
      }
      if (state.cash < capitalRouteFare) {
        showToast(`You need ${capitalRouteFare} coins for the trip to the capital.`);
        return;
      }
      state.cash -= capitalRouteFare;
      state.capitalRouteActionsRemaining -= capitalTravelActions;
      state.capitalLocation = "capital";
      addLog("Traveled from the docks to the capital", `−${capitalRouteFare} coins · ${capitalTravelActions} action`);
      render();
      showToast("You reached the capital with your fresh fish.");
    }

    function deliverCapitalFish() {
      const good = capitalCommissionGoods.find((entry) => entry.id === "fish");
      if (!isCapitalFishRouteDay() || state.capitalLocation !== "capital" || state.capitalFishDelivered > 0) return;
      if (state.capitalRouteActionsRemaining < capitalDeliveryActions) {
        showToast("You do not have an action left to deliver the fish.");
        return;
      }
      if (capitalFishStock() < good.quantity) {
        showToast(`You need ${good.quantity} crates of fresh fish to complete the commission delivery.`);
        return;
      }
      consumeInventory(good.quantity, good);
      state.capitalFishDelivered = good.quantity;
      state.capitalRouteActionsRemaining -= capitalDeliveryActions;
      addLog(`Delivered ${quantityWithUnit(good.quantity, good.unit)} to the capital commission`, `−${capitalDeliveryActions} action`);
      render();
      showToast("Fresh fish delivered to the capital commission.");
    }

    function expireCapitalFish() {
      const good = capitalCommissionGoods.find((entry) => entry.id === "fish");
      const quantity = currentProductStock(good);
      if (!quantity) return;
      consumeInventory(quantity, good);
      addLog(`Fresh fish spoiled at the end of Phase ${capitalFishExpiryPhase}`, `${quantityWithUnit(quantity, good.unit)} discarded`);
    }

    function sellCaravanTimber() {
      const good = caravanTenderGood("timber");
      const quantity = positiveInteger(el.caravanTimberSaleInput);
      const available = maxCaravanTimberSell();
      if (quantity < 1 || quantity > available) {
        showToast(`Only ${available} timber boards are available to sell.`);
        return;
      }
      const unitPrice = 11;
      const total = quantity * unitPrice;
      const costs = consumeInventory(quantity, good);
      const profit = total - costs.reduce((sum, cost) => sum + cost, 0);
      state.cash += total;
      state.caravanTimberBuyerDemandRemaining -= quantity;
      addLog(
        `Sold ${quantityWithUnit(quantity, good.unit)} to festival builders`,
        `${formatSignedCoins(total)} coins · ${formatSignedCoins(profit)} coins profit`
      );
      el.caravanTimberSaleInput.value = "1";
      render();
      showToast(`Sold ${quantityWithUnit(quantity, good.unit)} for ${total} coins.`);
    }

    function sellCaravanGrain() {
      const good = caravanTenderGood("grain");
      const quantity = positiveInteger(el.caravanGrainSaleInput);
      const available = maxCaravanGrainSell();
      if (quantity < 1 || quantity > available) {
        showToast(`Only ${available} sacks of grain are available to sell.`);
        return;
      }
      const unitPrice = 6;
      const total = quantity * unitPrice;
      const costs = consumeInventory(quantity, good);
      const profit = total - costs.reduce((sum, cost) => sum + cost, 0);
      state.cash += total;
      state.caravanGrainBuyerDemandRemaining -= quantity;
      addLog(
        `Sold ${quantityWithUnit(quantity, good.unit)} to festival inns`,
        `${formatSignedCoins(total)} coins · ${formatSignedCoins(profit)} coins profit`
      );
      el.caravanGrainSaleInput.value = "1";
      render();
      showToast(`Sold ${quantityWithUnit(quantity, good.unit)} for ${total} coins.`);
    }

    function sell() {
      const quantity = positiveInteger(el.sellInput);
      const product = currentSellProduct();
      const available = maxSell();
      if (quantity < 1 || quantity > available) {
        showToast(`Only ${Math.max(0, available)} ${product.unit} are available to sell.`);
        return;
      }
      const unitPrice = prices().sell;
      const total = quantity * unitPrice;
      const costs = consumeInventory(quantity, product);
      const profit = total - costs.reduce((sum, cost) => sum + cost, 0);
      state.cash += total;
      if (isBakingDay() || isStallRepairDay() || isFairPrepDay() || isVillageFairDay() || isHarborSupperDay() || isPierRepairsDay() || isHarborDepartureDay() || isMountainScaffoldsDay() || isMountainSmithMarketDay() || isMountainTollDay() || isMountainFinalSaleDay()) {
        state.buyerDemandRemaining -= quantity;
      }
      if (isBakingDay() || isVillageFairDay() || isHarborSupperDay() || isHarborDepartureDay() || isMountainScaffoldsDay() || isMountainSmithMarketDay() || isMountainTollDay() || isMountainFinalSaleDay()) {
        state.delivered += quantity;
      }
      if (isMountainFinalSaleDay()) state.mountainActionsRemaining -= 1;
      const buyer = isBakingDay()
        ? currentLevel().place
        : isStallRepairDay() || isFairPrepDay() ? "the carpenter"
          : isVillageFairDay() ? "the food vendors"
            : isHarborSupperDay() ? currentLevel().place
            : isPierRepairsDay() ? "the dock crews"
              : isMountainScaffoldsDay() ? "the builders"
              : isMountainSmithMarketDay() || isMountainFinalSaleDay() ? "the Valley Smiths"
              : isMountainTollDay() ? "the mountain bazaar"
          : isHarborDepartureDay() ? harborFishOrder.buyer.toLowerCase()
            : "the bazaar";
      addLog(
        `Sold ${quantityWithUnit(quantity, product.unit)} to ${buyer} · profit ${unitProfitDescription(costs, unitPrice, product.unit)}`,
        `${formatSignedCoins(total)} coins · ${formatSignedCoins(profit)} profit`
      );
      el.sellInput.value = "1";
      el.contractInput.max = String(maxContract());
      render();
      showToast(`Sold ${quantityWithUnit(quantity, product.unit)} for ${total} coins.`);
    }

    function sellGrain() {
      const quantity = positiveInteger(el.grainSellInput);
      const available = maxGrainSell();
      const order = currentGrainOrder();
      if (quantity < 1 || quantity > available) {
        showToast(`Only ${available} ${order.unit} are available to sell.`);
        return;
      }
      const costs = consumeInventory(quantity, order);
      const total = quantity * order.price;
      const profit = total - costs.reduce((sum, cost) => sum + cost, 0);
      state.cash += total;
      state.grainBuyerDemandRemaining -= quantity;
      if (isMountainFinalSaleDay()) {
        state.delivered += quantity;
        state.mountainActionsRemaining -= 1;
      }
      addLog(
        `Sold ${quantityWithUnit(quantity, order.unit)} to ${order.buyer} · profit ${unitProfitDescription(costs, order.price, order.unit)}`,
        `${formatSignedCoins(total)} coins · ${formatSignedCoins(profit)} profit`
      );
      el.grainSellInput.value = "1";
      render();
      showToast(`Sold ${quantityWithUnit(quantity, order.unit)} to ${order.buyer} for ${total} coins.`);
    }

    function sellFestivalGood(good, controls) {
      const quantity = positiveInteger(controls.sellInput);
      const available = maxFestivalGoodSell(good);
      if (quantity < 1 || quantity > available) {
        showToast(`Only ${available} pieces of ${good.name} can be sold to festival buyers.`);
        return;
      }
      const costs = consumeInventory(quantity, good);
      const total = quantity * good.sellPrice;
      const profit = total - costs.reduce((sum, cost) => sum + cost, 0);
      state.cash += total;
      state.festivalBuyerDemandRemaining[good.id] -= quantity;
      addLog(
        `Sold ${quantityWithUnit(quantity, good.unit)} to ${good.buyer} · profit ${unitProfitDescription(costs, good.sellPrice, good.unit)}`,
        `${formatSignedCoins(total)} coins · ${formatSignedCoins(profit)} profit`
      );
      controls.sellInput.value = "1";
      render();
      showToast(`Sold ${quantityWithUnit(quantity, good.unit)} of ${good.name} for ${total} coins.`);
    }

    function selectCaravanTender(tenderId) {
      if (!isCaravanTenderOfferDay() || state.caravanTenderId) return;
      const tender = caravanTenders.find((entry) => entry.id === tenderId);
      if (!tender) return;
      state.caravanTenderId = tender.id;
      state.caravanTenderStatus = "active";
      render();
      showToast(`${tender.name} tender selected. Collect its goods before Phase 24.`);
    }

    function settleCaravanTender() {
      const tender = currentCaravanTender();
      if (!tender) return;
      const missing = tender.goods
        .map((requirement) => {
          const good = caravanTenderGood(requirement.goodId);
          const shortfall = requirement.quantity - currentProductStock(good);
          return shortfall > 0
            ? `${quantityWithUnit(shortfall, good.unit)} of ${good.displayName.toLowerCase()}`
            : "";
        })
        .filter(Boolean);
      if (missing.length) {
        state.caravanTenderStatus = "missed";
        state.caravanTenderMissing = missing;
        addLog(`Missed the ${tender.name.toLowerCase()} tender`, `Missing ${missing.join(" and ")}`);
        return;
      }
      let payout = 0;
      let cost = 0;
      for (const requirement of tender.goods) {
        const good = caravanTenderGood(requirement.goodId);
        const costs = consumeInventory(requirement.quantity, good);
        payout += requirement.quantity * good.tenderPrice;
        cost += costs.reduce((sum, unitCost) => sum + unitCost, 0);
      }
      state.cash += payout;
      state.caravanTenderPayout = payout;
      state.caravanTenderStatus = "fulfilled";
      state.caravanTenderMissing = [];
      addLog(
        `Fulfilled the ${tender.name.toLowerCase()} tender`,
        `${formatSignedCoins(payout)} coins · ${formatSignedCoins(payout - cost)} profit`
      );
    }

    function chooseMountainStartingSide(location) {
      if (!isMountainFinalSaleDay() || state.mountainLocation || (location !== "valley" && location !== "summit")) return;
      state.mountainLocation = location;
      render();
      showToast(`Starting at the ${location === "valley" ? "Valley" : "Summit"}.`);
    }

    function crossMountainMarket() {
      if (!isMountainFinalSaleDay() || !state.mountainLocation) return;
      if (state.mountainActionsRemaining < 1) {
        showToast("You have no actions left to cross.");
        return;
      }
      if (state.cash < mountainNormalFare) {
        showToast(`You need ${mountainNormalFare} coins to cross.`);
        return;
      }
      const origin = state.mountainLocation;
      state.mountainLocation = origin === "valley" ? "summit" : "valley";
      state.cash -= mountainNormalFare;
      state.mountainActionsRemaining -= 1;
      addLog(`Crossed from ${origin === "valley" ? "Valley" : "Summit"} to ${state.mountainLocation === "valley" ? "Valley" : "Summit"}`, `−${mountainNormalFare} coins · 1 action`);
      render();
      showToast(`Crossed to the ${state.mountainLocation === "valley" ? "Valley" : "Summit"}.`);
    }

    function settleDelivery(quantity, unitPrice, buyerName, product) {
      if (!quantity) return;
      const level = currentLevel();
      const deliveryProduct = product || currentProduct();
      const payout = quantity * unitPrice;
      const costs = consumeInventory(quantity, deliveryProduct);
      const profit = payout - costs.reduce((sum, cost) => sum + cost, 0);
      state.cash += payout;
      if (state.level === 2 || deliveryProduct.item === level.item) state.delivered += quantity;
      addLog(
        `${buyerName || level.place} received ${quantityWithUnit(quantity, deliveryProduct.unit)} · profit ${unitProfitDescription(costs, unitPrice, deliveryProduct.unit)}`,
        `${formatSignedCoins(payout)} coins · ${formatSignedCoins(profit)} profit`
      );
    }

    function createAction(label, className, handler) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `button ${className}`;
      button.textContent = label;
      button.addEventListener("click", handler);
      return button;
    }

    function openResult({ won, final, title, copy }) {
      state.locked = true;
      render();
      el.resultIcon.textContent = won ? (final ? "🏆" : "🎉") : "📉";
      el.resultTitle.textContent = title;
      el.resultCopy.textContent = copy;
      el.resultActions.replaceChildren();

      if (!won) {
        el.resultActions.append(createAction("Retry level", "button-primary", retryLevel));
      } else if (final) {
        el.resultActions.append(createAction("Play again", "button-primary", () => {
          state.completedLevels = [];
          startLevel(0);
          closeModal();
        }));
      } else {
        el.resultActions.append(createAction("Retry level", "button-light", retryLevel));
        el.resultActions.append(createAction("Next level →", "button-primary", advanceLevel));
      }
      el.modal.classList.add("open");
    }

    function closeModal() { el.modal.classList.remove("open"); }

    function finishLevel() {
      settleDelivery(state.pendingDelivery, state.pendingPrice, state.pendingPlace);
      state.pendingDelivery = 0;
      state.pendingPlace = "";
      const level = currentLevel();
      const deliveryUnit = level.deliveryUnit || level.unit;
      const enoughDeliveries = state.delivered >= level.deliveryGoal;
      const enoughCash = state.cash >= level.cashGoal;
      const won = enoughDeliveries && enoughCash;
      if (won) {
        if (!state.completedLevels.includes(state.level)) state.completedLevels.push(state.level);
        const final = state.level === levels.length - 1;
        openResult({
          won: true,
          final,
          title: final ? "Master of the markets!" : level.winTitle,
          copy: final
            ? `You completed all 30 phases, delivered ${state.delivered} ${deliveryUnit}, and finished with ${state.cash} coins. You are the Market Master!`
            : `You delivered ${state.delivered} ${deliveryUnit} and finished with ${state.cash} coins. The next market is ready when you are.`
        });
      } else {
        const reasons = [];
        if (!enoughDeliveries) reasons.push(`${quantityWithUnit(level.deliveryGoal - state.delivered, deliveryUnit)} more to deliver`);
        if (!enoughCash) reasons.push(`${level.cashGoal - state.cash} more coins to earn`);
        openResult({
          won: false,
          title: "The market day is done",
          copy: `This level needs ${reasons.join(" and ")}. Retry the level to start fresh and try a different trading plan.`
        });
      }
    }

    function endDay() {
      if (state.locked) return;
      if (isCaravanTenderOfferDay() && !state.caravanTenderId) {
        showToast("Choose one festival tender before closing the day.");
        return;
      }
      if (isMountainFinalSaleDay() && !state.mountainLocation) {
        showToast("Choose a starting market before closing the day.");
        return;
      }
      const travelFare = mountainFareForNextMarket();
      if (state.cash < travelFare) {
        showToast(`You need ${travelFare} coins to travel to the next market.`);
        return;
      }
      const deliveryProduct = currentProduct();
      state.pendingDelivery = Math.max(0, Math.min(
        currentLevel().order,
        currentProductStock(),
        Math.floor(Number(el.contractInput.value) || 0)
      ));
      state.pendingPrice = prices().contract;
      state.pendingPlace = currentOrderBuyer();
      if (state.day === 6) {
        expireCapitalFish();
        finishLevel();
        return;
      }
      if (travelFare > 0) {
        state.cash -= travelFare;
        const fareDescription = isMountainSmithMarketDay()
          ? "Paid the temporary road toll"
          : "Paid the normal mountain travel fare";
        addLog(fareDescription, `−${travelFare} coins`);
      }
      state.day += 1;
      settleDelivery(state.pendingDelivery, state.pendingPrice, state.pendingPlace, deliveryProduct);
      if (isCapitalBridgeSettlementDay()) settleCapitalBridgeOrder();
      if (isBakingDay()) {
        state.buyerDemandRemaining = Math.max(0, currentLevel().order - state.pendingDelivery);
      } else if (isStallRepairDay()) {
        state.buyerDemandRemaining = 4;
      } else if (isFairPrepDay()) {
        state.buyerDemandRemaining = 2;
      } else if (isVillageFairDay()) {
        state.buyerDemandRemaining = Math.max(0, currentLevel().order - state.pendingDelivery);
      } else if (isHarborSupperDay()) {
        state.buyerDemandRemaining = Math.max(0, currentLevel().order - state.pendingDelivery);
      } else if (isPierRepairsDay()) {
        state.buyerDemandRemaining = 4;
      } else if (isMountainScaffoldsDay()) {
        state.buyerDemandRemaining = 4;
      } else if (isMountainSmithMarketDay()) {
        state.buyerDemandRemaining = Math.max(0, currentLevel().order - state.pendingDelivery);
      } else if (isMountainTollDay()) {
        state.buyerDemandRemaining = mountainLocalDemand;
      } else if (isMountainFinalSaleDay()) {
        state.buyerDemandRemaining = mountainIronOrder.quantity;
        state.grainBuyerDemandRemaining = mountainGrainOrder.quantity;
        state.mountainLocation = "";
        state.mountainActionsRemaining = 3;
      } else if (isHarborDepartureDay()) {
        state.buyerDemandRemaining = harborFishOrder.quantity;
        state.grainBuyerDemandRemaining = harborGrainOrder.quantity;
      } else if (isCaravanStageExpressionDay()) {
        state.caravanTimberBuyerDemandRemaining = 4;
      } else if (isCaravanExtraTablesDay()) {
        state.caravanGrainBuyerDemandRemaining = 3;
      } else if (isCaravanFestivalDay()) {
        state.festivalBuyerDemandRemaining = { pottery: 4, dyedCloth: 3 };
        settleCaravanTender();
      } else if (isCapitalConvoyDay()) {
        state.capitalGrainBuyerDemandRemaining = capitalBakerGrainDemand;
      } else if (isCapitalFinalCatchDay()) {
        state.capitalLocation = "docks";
        state.capitalRouteActionsRemaining = capitalRouteActions;
      }
      state.pendingDelivery = 0;
      state.pendingPrice = 0;
      state.pendingPlace = "";
      el.contractInput.value = "0";
      el.buyInput.value = "1";
      el.sellInput.value = "1";
      el.grainBuyInput.value = "1";
      el.grainSellInput.value = "1";
      el.caravanTimberSaleInput.value = "1";
      el.caravanGrainSaleInput.value = "1";
      render();
      showToast(`Day ${state.day - 1} is complete. Tomorrow's market is open!`);
    }

    function startLevel(index) {
      state.level = index;
      state.day = 1;
      state.cash = currentLevel().startCash;
      state.stock = 0;
      state.inventoryLots = [];
      state.delivered = 0;
      state.pendingDelivery = 0;
      state.pendingPrice = 0;
      state.pendingPlace = "";
      state.buyerDemandRemaining = currentLevel().order;
      state.grainBuyerDemandRemaining = 0;
      state.mountainLocation = "";
      state.mountainActionsRemaining = 0;
      state.festivalBuyerDemandRemaining = { pottery: 0, dyedCloth: 0 };
      state.caravanTimberBuyerDemandRemaining = 0;
      state.caravanGrainBuyerDemandRemaining = 0;
      state.caravanTenderId = "";
      state.caravanTenderStatus = "offered";
      state.caravanTenderPayout = 0;
      state.caravanTenderMissing = [];
      state.capitalCommissionStatus = "posted";
      state.capitalGrainBuyerDemandRemaining = 0;
      state.capitalBridgeOrderStatus = "upcoming";
      state.capitalBridgeOrderPayout = 0;
      state.capitalBridgeOrderMissing = 0;
      state.capitalLocation = "";
      state.capitalRouteActionsRemaining = 0;
      state.capitalFishBought = 0;
      state.capitalFishDelivered = 0;
      state.log = [];
      state.finished = false;
      state.locked = false;
      el.buyInput.value = "1";
      el.sellInput.value = "1";
      el.contractInput.value = "0";
      el.grainBuyInput.value = "1";
      el.grainSellInput.value = "1";
      el.caravanTimberSaleInput.value = "1";
      el.caravanGrainSaleInput.value = "1";
      el.festivalGoods.forEach((controls) => {
        controls.buyInput.value = "1";
        controls.sellInput.value = "1";
      });
      el.caravanTenderGoods.forEach((controls) => {
        controls.input.value = "1";
      });
      el.capitalCommissionGoods.forEach((controls) => {
        controls.input.value = "1";
      });
      el.capitalGrainSaleInput.value = "1";
      el.capitalBridgeTimberInput.value = "1";
      render();
    }

    function retryLevel() {
      closeModal();
      startLevel(state.level);
      showToast(`${currentLevel().name} restarted. Good luck!`);
    }

    function advanceLevel() {
      closeModal();
      if (state.level >= levels.length - 1) return;
      startLevel(state.level + 1);
      showToast(`Welcome to ${currentLevel().name}!`);
    }

    el.buyButton.addEventListener("click", buy);
    el.grainBuyButton.addEventListener("click", buyGrain);
    el.sellButton.addEventListener("click", sell);
    el.grainSellButton.addEventListener("click", sellGrain);
    el.startValley.addEventListener("click", () => chooseMountainStartingSide("valley"));
    el.startSummit.addEventListener("click", () => chooseMountainStartingSide("summit"));
    el.mountainCrossButton.addEventListener("click", crossMountainMarket);
    el.festivalGoods.forEach((controls, index) => {
      const good = caravanFestivalGoods[index];
      controls.buyButton.addEventListener("click", () => buyFestivalGood(good, controls));
      controls.sellButton.addEventListener("click", () => sellFestivalGood(good, controls));
      controls.buyInput.addEventListener("input", () => {
        const limit = maxFestivalGoodBuy(good);
        if (Number(controls.buyInput.value) > limit) controls.buyInput.value = String(limit);
        render();
      });
      controls.sellInput.addEventListener("input", () => {
        const limit = maxFestivalGoodSell(good);
        if (Number(controls.sellInput.value) > limit) controls.sellInput.value = String(limit);
        render();
      });
    });
    el.caravanTenders.forEach((button, index) => {
      button.addEventListener("click", () => selectCaravanTender(caravanTenders[index].id));
    });
    el.caravanTenderGoods.forEach((controls, index) => {
      const good = caravanTenderGoods[index];
      controls.button.addEventListener("click", () => buyCaravanTenderGood(good, controls));
      controls.input.addEventListener("input", () => {
        const limit = maxCaravanTenderGoodBuy(good);
        if (Number(controls.input.value) > limit) controls.input.value = String(limit);
        render();
      });
    });
    el.capitalCommissionGoods.forEach((controls, index) => {
      const good = capitalCommissionGoods[index];
      controls.button.addEventListener("click", () => buyCapitalCommissionGood(good, controls));
      controls.input.addEventListener("input", () => {
        const limit = maxCapitalCommissionGoodBuy(good);
        if (Number(controls.input.value) > limit) controls.input.value = String(limit);
        render();
      });
    });
    el.capitalFishTravelButton.addEventListener("click", travelToCapitalForFish);
    el.capitalFishDeliverButton.addEventListener("click", deliverCapitalFish);
    el.capitalGrainSaleButton.addEventListener("click", sellCapitalGrain);
    el.capitalGrainSaleInput.addEventListener("input", () => {
      const limit = maxCapitalGrainSell();
      if (Number(el.capitalGrainSaleInput.value) > limit) {
        el.capitalGrainSaleInput.value = String(limit);
      }
      render();
    });
    el.capitalBridgeTimberButton.addEventListener("click", buyCapitalBridgeTimber);
    el.capitalBridgeTimberInput.addEventListener("input", () => {
      const limit = maxCapitalBridgeTimberBuy();
      if (Number(el.capitalBridgeTimberInput.value) > limit) {
        el.capitalBridgeTimberInput.value = String(limit);
      }
      render();
    });
    el.caravanTimberSaleButton.addEventListener("click", sellCaravanTimber);
    el.caravanTimberSaleInput.addEventListener("input", () => {
      const limit = maxCaravanTimberSell();
      if (Number(el.caravanTimberSaleInput.value) > limit) {
        el.caravanTimberSaleInput.value = String(limit);
      }
      render();
    });
    el.caravanGrainSaleButton.addEventListener("click", sellCaravanGrain);
    el.caravanGrainSaleInput.addEventListener("input", () => {
      const limit = maxCaravanGrainSell();
      if (Number(el.caravanGrainSaleInput.value) > limit) {
        el.caravanGrainSaleInput.value = String(limit);
      }
      render();
    });
    el.endDay.addEventListener("click", endDay);
    el.retry.addEventListener("click", () => {
      if (state.locked) closeModal();
      retryLevel();
    });
    el.contractInput.addEventListener("input", () => {
      const max = maxContract();
      const quantity = Math.floor(Number(el.contractInput.value) || 0);
      if (quantity > max) el.contractInput.value = String(max);
      if (quantity < 0) el.contractInput.value = "0";
      render();
    });
    el.buyInput.addEventListener("input", () => {
      const limit = maxBuy();
      if (Number(el.buyInput.value) > limit) el.buyInput.value = String(limit);
    });
    el.grainBuyInput.addEventListener("input", () => {
      const limit = maxGrainBuy();
      if (Number(el.grainBuyInput.value) > limit) el.grainBuyInput.value = String(limit);
    });
    el.grainSellInput.addEventListener("input", () => {
      const available = maxGrainSell();
      if (Number(el.grainSellInput.value) > available) el.grainSellInput.value = String(available);
      render();
    });
    el.sellInput.addEventListener("input", () => {
      const available = maxSell();
      if (Number(el.sellInput.value) > available) el.sellInput.value = String(available);
      render();
    });
    el.modal.addEventListener("click", (event) => {
      if (event.target === el.modal && state.locked) showToast("Choose an option to continue.");
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && el.modal.classList.contains("open")) showToast("Choose an option to continue.");
    });

    render();
