window.MICRO_QUIZ = (() => {
  "use strict";

  const TOPICS = {
    basics: "Elasticity basics",
    ped: "Price elasticity of demand",
    types: "Demand types & curves",
    tr: "Elasticity & total revenue",
    determinants: "Determinants of PED",
    yed: "Income elasticity",
    xed: "Cross-price elasticity",
    pes: "Price elasticity of supply"
  };

  const mcq = (id, topic, source, tag, text, options, answer, explain) => ({
    id, topic, source, tag, text, options, answer, explain, type: "mcq"
  });

  const tf = (id, topic, source, tag, text, answer, explain) => ({
    id, topic, source, tag, text, answer, explain, type: "tf"
  });

  const questions = [
    /* ---------------- Elasticity basics ---------------- */
    mcq("p-basics-1", "basics", "practice", "Practice",
      "Elasticity of variable A with respect to variable B is calculated as:",
      [
        "Percentage change in B ÷ percentage change in A",
        "Percentage change in A ÷ percentage change in B",
        "Change in A ÷ change in B",
        "A × B"
      ], 1,
      "Elasticity compares relative movements: the percentage change in the variable being explained (A) divided by the percentage change in the variable doing the explaining (B)."),

    mcq("p-basics-2", "basics", "practice", "Practice",
      "Which formula gives the price elasticity of demand?",
      [
        "%Δ quantity demanded ÷ %Δ price",
        "%Δ price ÷ %Δ quantity demanded",
        "Δ quantity demanded ÷ Δ price",
        "Price × quantity demanded"
      ], 0,
      "Price elasticity of demand is the percentage change in quantity demanded divided by the percentage change in price. The last option is total revenue, not elasticity."),

    mcq("p-basics-3", "basics", "practice", "Practice",
      "Economists usually read price elasticity of demand as an absolute value because:",
      [
        "Price and quantity demanded move in opposite directions on a demand curve",
        "Quantity demanded is always larger than price",
        "Elasticity can never be negative",
        "The midpoint formula removes the minus sign automatically"
      ], 0,
      "A price increase lowers quantity demanded, so the raw ratio is negative. The sign is dropped to compare responsiveness, and demand is called elastic when |PED| > 1."),

    mcq("p-basics-4", "basics", "practice", "Practice",
      "If the price elasticity of demand for a good is 0.3, demand is:",
      ["Inelastic", "Elastic", "Unitary elastic", "Perfectly elastic"], 0,
      "0.3 is between 0 and 1, so the percentage change in quantity demanded is smaller than the percentage change in price: demand is inelastic."),

    tf("s5tf6", "basics", "slides", "S5 · True / False",
      "Unitary elasticity means the percentage change in quantity of a product demanded is the same as the percentage change in price in absolute value.",
      true,
      "This is the definition of unitary elasticity: |%Δ quantity demanded| = |%Δ price|, so PED = 1."),

    /* ---------------- Price elasticity of demand ---------------- */
    mcq("s5q1", "ped", "slides", "S5 · Q1",
      "What does Price Elasticity of Demand measure?",
      [
        "The responsiveness of demand to a change in income",
        "The responsiveness of supply to a change in price",
        "The responsiveness of demand to a change in price",
        "The responsiveness of supply to a change in income"
      ], 2,
      "PED measures how strongly quantity demanded reacts to a price change. Demand reacting to income is YED, and supply reacting to price is PES."),

    mcq("s5q13", "ped", "slides", "S5 · Q13",
      "What type of elasticity would be useful for a business deciding whether to increase the price of its product?",
      [
        "Price Elasticity of Demand",
        "Price Elasticity of Supply",
        "Income Elasticity of Demand",
        "Cross-Price Elasticity of Demand"
      ], 0,
      "PED predicts how much sales fall when the firm raises its price, and therefore whether total revenue rises or falls. The other elasticities describe different relationships."),

    mcq("p-ped-1", "ped", "practice", "Practice",
      "Price falls from 10 to 8, and quantity demanded rises from 40 to 60. Using the midpoint formula, PED (absolute value) is about:",
      ["0.56", "1.80", "0.40", "2.50"], 1,
      "Midpoint %ΔQ = 20 ÷ 50 = 40%; midpoint %ΔP = 2 ÷ 9 ≈ 22.2%. PED = 40 ÷ 22.2 ≈ 1.8, so demand is elastic over this range."),

    mcq("p-ped-2", "ped", "practice", "Practice",
      "The main advantage of the midpoint formula is that it:",
      [
        "Gives the same elasticity whether price rises or falls between two points",
        "Always produces an elasticity below 1",
        "Ignores percentage changes completely",
        "Measures only income effects"
      ], 0,
      "Using the average of the starting and ending values as the base avoids getting a different elasticity when the direction of the price change is reversed."),

    mcq("p-ped-3", "ped", "practice", "Practice",
      "If PED equals 1.5 and price rises by 4%, quantity demanded falls by about:",
      ["2.7%", "6.0%", "0.4%", "1.5%"], 1,
      "PED = %ΔQ ÷ %ΔP, so %ΔQ = 1.5 × 4% = 6%. Because the elasticity is above 1, the quantity response is proportionally larger than the price change."),

    /* ---------------- Demand types & curves ---------------- */
    mcq("s5q2", "types", "slides", "S5 · Q2",
      "If the PED for a product is greater than 1, the demand is:",
      ["Elastic", "Inelastic", "Unitary", "Perfectly inelastic"], 0,
      "A value above 1 means quantity demanded changes proportionally more than price. Values below 1 are inelastic, and exactly 1 is unitary."),

    mcq("s5q3", "types", "slides", "S5 · Q3",
      "Which of the following goods is likely to have inelastic demand?",
      ["Luxury cars", "Bread", "Airline tickets", "Designer clothing"], 1,
      "Bread is a necessity with few close substitutes and a small budget share, so its quantity demanded reacts little to price. The other three are luxuries or discretionary purchases."),

    mcq("s5q4", "types", "slides", "S5 · Q4",
      "When PED is equal to 1, it is referred to as:",
      ["Perfectly elastic", "Perfectly inelastic", "Unitary elastic", "Relatively inelastic"], 2,
      "PED = 1 is unitary elasticity: the percentage change in quantity demanded equals the percentage change in price."),

    mcq("s5q5", "types", "slides", "S5 · Q5",
      "If the price of a good increases by 20% and the quantity demanded decreases by 10%, the demand is:",
      ["Elastic", "Inelastic", "Unitary", "Perfectly elastic"], 1,
      "PED = 10 ÷ 20 = 0.5. Since 0.5 < 1, the quantity response is proportionally smaller than the price change, so demand is inelastic."),

    mcq("s5q7", "types", "slides", "S5 · Q7",
      "A vertical demand curve indicates which type of elasticity?",
      ["Perfectly elastic demand", "Perfectly inelastic demand", "Elastic demand", "Unitary elastic demand"], 1,
      "A vertical curve means quantity demanded stays the same at every price, so PED = 0: perfectly inelastic."),

    mcq("s5q10", "types", "slides", "S5 · Q10",
      "Which of the following is likely to have perfectly inelastic demand?",
      ["Insulin for diabetics", "Gourmet chocolates", "Movie tickets", "Designer shoes"], 0,
      "Insulin is essential for diabetics and has no close substitute, so quantity demanded barely changes with price. The other goods are discretionary."),

    mcq("s5q12", "types", "slides", "S5 · Q12",
      "If a 5% increase in price results in a 5% decrease in quantity demanded, the demand is:",
      ["Elastic", "Inelastic", "Unitary", "Perfectly elastic"], 2,
      "PED = 5 ÷ 5 = 1: the two percentage changes are equal, which is unitary elasticity."),

    tf("s5tf1", "types", "slides", "S5 · True / False",
      "On a straight-line demand curve, elasticity differs from one point to another.",
      true,
      "On a straight-line demand curve the slope is constant, but the ratio of price to quantity changes. Elasticity is high near the price axis, equals 1 at the midpoint, and is low near the quantity axis."),

    tf("s5tf5", "types", "slides", "S5 · True / False",
      "Perfectly inelastic demand is demand in which quantity demanded responds at all to a change in price.",
      false,
      "The opposite is true. Perfectly inelastic demand means quantity demanded does not respond at all to price changes; its curve is vertical."),

    mcq("p-types-1", "types", "practice", "Practice",
      "A horizontal demand curve represents:",
      ["Perfectly inelastic demand", "Unitary demand", "Perfectly elastic demand", "Inelastic demand"], 2,
      "At the shown price consumers will buy any quantity, but at a slightly higher price quantity demanded drops to zero. This is perfectly elastic demand, with PED = infinity."),

    mcq("p-types-2", "types", "practice", "Practice",
      "At the midpoint of a straight-line demand curve, elasticity is:",
      ["Zero", "One", "Infinity", "Negative one only at the price intercept"], 1,
      "The midpoint is the unit-elastic point where the percentage change in quantity demanded equals the percentage change in price. Above it demand is elastic; below it demand is inelastic."),

    tf("p-types-3", "types", "practice", "Practice",
      "Along a downward-sloping straight-line demand curve, the upper half is elastic.",
      true,
      "In the upper segment, price is high and quantity is low, so a given percentage price change produces a larger percentage quantity change. Elasticity falls as you move down the curve."),

    /* ---------------- Elasticity and total revenue ---------------- */
    mcq("s5q14", "tr", "slides", "S5 · Q14",
      "What happens to total revenue when the price increases and demand is elastic?",
      [
        "Total revenue increases",
        "Total revenue decreases",
        "Total revenue remains unchanged",
        "None of the above"
      ], 1,
      "With elastic demand, a price rise causes a proportionally larger fall in quantity sold, so total revenue (P × Q) decreases."),

    mcq("p-tr-1", "tr", "practice", "Practice",
      "Demand is inelastic and the firm raises its price. Total revenue will:",
      ["Increase", "Decrease", "Stay exactly the same", "Fall to zero"], 0,
      "When PED < 1, quantity falls by a smaller percentage than price rises, so the higher price more than offsets the lost sales and revenue increases."),

    mcq("p-tr-2", "tr", "practice", "Practice",
      "If demand is unitary elastic, a price change leaves total revenue:",
      ["Rising", "Falling", "Unchanged", "Equal to zero"], 2,
      "The percentage gain or loss from price is exactly offset by the opposite percentage change in quantity, so total revenue stays constant."),

    mcq("p-tr-3", "tr", "practice", "Practice",
      "If demand is elastic, a price cut will:",
      ["Increase total revenue", "Decrease total revenue", "Leave total revenue unchanged", "Make demand perfectly inelastic"], 0,
      "A lower price brings a proportionally larger increase in quantity sold, so total revenue rises. This is the revenue logic behind discounts in elastic markets."),

    mcq("p-tr-4", "tr", "practice", "Practice",
      "Demand is perfectly inelastic and price falls. Total revenue will:",
      ["Increase", "Decrease", "Stay unchanged", "Fall to zero"], 1,
      "Quantity demanded does not change at all when demand is perfectly inelastic, so a lower price simply multiplies the same quantity by a smaller price: revenue falls."),

    tf("p-tr-5", "tr", "practice", "Practice",
      "Total revenue reaches its maximum at the price-quantity point where price elasticity of demand equals one.",
      true,
      "Revenue rises while demand is elastic and falls once demand becomes inelastic, so it peaks at the unit-elastic point."),

    mcq("p-tr-6", "tr", "practice", "Practice",
      "Demand is perfectly elastic. If the firm raises its price above the market price, total revenue will:",
      ["Rise steadily", "Fall to zero", "Stay exactly the same", "Double"], 1,
      "At a perfectly elastic demand curve, any price above the market level makes quantity demanded drop to zero. With no units sold, total revenue is zero."),

    /* ---------------- Determinants of PED ---------------- */
    mcq("s5q15", "determinants", "slides", "S5 · Q15",
      "Which of the following factors affects price elasticity of demand?",
      ["Availability of substitutes", "Importance of the product", "Time dimension", "All of the above"], 3,
      "The slides list all three determinants: substitutes, the importance of the product to consumers, and the time period considered."),

    mcq("s5q16", "determinants", "slides", "S5 · Q16",
      "What is the relationship between the availability of substitutes and price elasticity of demand?",
      ["Negative relationship", "No relationship", "Positive relationship", "Inverse relationship"], 2,
      "The more close substitutes a good has, the easier consumers switch away when its price rises, so the more elastic demand becomes: a positive relationship."),

    mcq("s5q17", "determinants", "slides", "S5 · Q17",
      "How does the importance of a product to consumers affect its price elasticity of demand?",
      ["Positive relationship", "Negative relationship", "No effect", "Perfectly elastic"], 1,
      "The more important or necessary the product, the less consumers cut back when its price rises. Importance and elasticity move in opposite directions: a negative relationship."),

    mcq("s5q18", "determinants", "slides", "S5 · Q18",
      "Which of the following statements about the time dimension and price elasticity of demand is correct?",
      [
        "The longer the time period, the lower the elasticity",
        "The shorter the time period, the higher the elasticity",
        "The longer the time period, the higher the elasticity",
        "Time does not affect elasticity"
      ], 2,
      "Consumers need time to adjust habits and find alternatives. The longer the period, the greater the quantity response, so demand becomes more elastic."),

    mcq("p-det-1", "determinants", "practice", "Practice",
      "A good has many close substitutes. Its demand is likely to be:",
      ["More elastic", "Less elastic", "Perfectly inelastic", "Unaffected by price"], 0,
      "Close substitutes give buyers an easy exit when the price rises, so quantity demanded responds strongly and demand is more elastic."),

    mcq("p-det-2", "determinants", "practice", "Practice",
      "Which good is likely to have the least elastic demand?",
      ["A life-saving medicine", "A popular soft drink", "A new smartphone", "A holiday package"], 0,
      "A life-saving medicine is highly important and has few substitutes, so demand changes little with price. The other goods are discretionary and substitutable."),

    mcq("p-det-3", "determinants", "practice", "Practice",
      "Demand for gasoline is usually more elastic in the long run than in the short run because:",
      [
        "Consumers have more time to change cars, routes, or habits",
        "Gasoline becomes a luxury in the long run",
        "The price of gasoline never changes in the long run",
        "Long-run demand curves are always vertical"
      ], 0,
      "The time dimension works through adjustment. Over years, drivers can switch to efficient vehicles, public transport, or closer homes, making quantity more responsive to price."),

    /* ---------------- Income elasticity (YED) ---------------- */
    mcq("s5q8", "yed", "slides", "S5 · Q8",
      "For which type of good is demand likely to decrease as income increases?",
      ["Normal good", "Luxury good", "Inferior good", "Giffen good"], 2,
      "An inferior good has a negative income elasticity: when income rises, consumers buy less of it and move to better alternatives."),

    mcq("s6q11", "yed", "slides", "S6 · Q11",
      "What does Income Elasticity of Demand measure?",
      [
        "The responsiveness of demand to a change in price",
        "The responsiveness of supply to a change in price",
        "The responsiveness of demand to a change in income",
        "The responsiveness of supply to a change in income"
      ], 2,
      "YED measures how quantity demanded responds to a change in consumer income, with price held constant."),

    mcq("s6q12", "yed", "slides", "S6 · Q12",
      "A normal good has an Income Elasticity of Demand that is:",
      ["Positive", "Negative", "Zero", "Infinite"], 0,
      "For a normal good, demand rises when income rises, so YED is positive. Necessities have 0 < YED < 1 and luxuries have YED > 1."),

    mcq("s6q13", "yed", "slides", "S6 · Q13",
      "If YED for a product is negative, the product is:",
      ["A luxury good", "A normal good", "An inferior good", "A Giffen good"], 2,
      "A negative YED means quantity demanded falls as income rises, which defines an inferior good."),

    mcq("s6q14", "yed", "slides", "S6 · Q14",
      "Which of the following is likely to have a high positive YED?",
      ["Bread", "Instant noodles", "Organic food", "Public transportation"], 2,
      "Organic food behaves like a luxury: demand rises strongly when incomes rise. Bread is a necessity, while instant noodles and public transport can behave like inferior goods."),

    mcq("s6q15", "yed", "slides", "S6 · Q15",
      "When YED is greater than 1, the good is considered:",
      ["A necessity", "A luxury", "An inferior good", "Perfectly elastic"], 1,
      "YED above 1 is income elastic: demand rises by a larger percentage than income does. These are luxury goods, such as high-end electronics."),

    mcq("p-yed-1", "yed", "practice", "Practice",
      "Income elasticity of demand is calculated as:",
      [
        "%Δ quantity demanded ÷ %Δ income",
        "%Δ income ÷ %Δ quantity demanded",
        "%Δ quantity demanded ÷ %Δ price",
        "%Δ price ÷ %Δ income"
      ], 0,
      "YED = percentage change in quantity demanded divided by the percentage change in income. Dividing by price would give PED instead."),

    mcq("p-yed-2", "yed", "practice", "Practice",
      "Income rises by 10% and quantity demanded rises by 4%. YED is:",
      ["0.4, a necessity", "4.0, a luxury", "−0.4, an inferior good", "1.0, unitary"], 0,
      "YED = 4 ÷ 10 = 0.4. Because 0 < YED < 1, demand is income inelastic and the good is a necessity."),

    mcq("p-yed-3", "yed", "practice", "Practice",
      "Which set of YED values correctly matches necessity, luxury, and inferior good?",
      [
        "0.5, 2.0, −0.8",
        "2.0, 0.5, 0.8",
        "−0.8, 0.5, 2.0",
        "0, 0, 0"
      ], 0,
      "Necessities are income inelastic with 0 < YED < 1, luxuries are income elastic with YED > 1, and inferior goods have a negative YED."),

    mcq("p-yed-4", "yed", "practice", "Practice",
      "Instant noodles are often used as an example of an inferior good because:",
      [
        "Demand for them falls when income rises",
        "Their price elasticity is always zero",
        "They have many luxury substitutes",
        "Their YED is greater than one"
      ], 0,
      "When incomes rise, consumers switch from cheap staples to better food, so demand for instant noodles falls: a negative income elasticity."),

    /* ---------------- Cross-price elasticity (XED) ---------------- */
    mcq("s5q9", "xed", "slides", "S5 · Q9",
      "If the price of a substitute good increases, the demand for the original good will:",
      ["Increase", "Decrease", "Remain the same", "Become perfectly inelastic"], 0,
      "A higher price for the substitute makes the original good relatively cheaper, so consumers switch toward it and its demand increases. Substitutes have a positive XED."),

    mcq("s6q16", "xed", "slides", "S6 · Q16",
      "What does Cross-Price Elasticity of Demand measure?",
      [
        "The responsiveness of demand for one good to a change in income",
        "The responsiveness of supply to a change in the price of another good",
        "The responsiveness of demand for one good to a change in the price of another good",
        "The responsiveness of supply to a change in income"
      ], 2,
      "XED links two markets: it measures the percentage change in quantity demanded of one good when the price of another good changes."),

    mcq("s6q17", "xed", "slides", "S6 · Q17",
      "If the XED between two goods is positive, the goods are:",
      ["Complements", "Substitutes", "Unrelated", "Inferior goods"], 1,
      "A positive XED means a rise in the price of one good increases demand for the other, which is the signature of substitutes."),

    mcq("s6q18", "xed", "slides", "S6 · Q18",
      "Which of the following pairs of goods is likely to have a positive XED?",
      ["Tea and coffee", "Printers and ink cartridges", "Bread and butter", "Gasoline and cars"], 0,
      "Tea and coffee are substitutes: if coffee becomes more expensive, some consumers buy more tea. The other pairs are complements and have negative XED."),

    mcq("s6q19", "xed", "slides", "S6 · Q19",
      "If the XED between two goods is negative, the goods are:",
      ["Complements", "Substitutes", "Unrelated", "Normal goods"], 0,
      "A negative XED means a price rise for one good reduces demand for the other because they are consumed together, as with printers and ink."),

    mcq("s6q20", "xed", "slides", "S6 · Q20",
      "When XED is zero, the goods are:",
      ["Complements", "Substitutes", "Unrelated", "Perfectly elastic"], 2,
      "Zero XED means a price change in one good has no effect on demand for the other. The slides use bread and bicycles as the example of unrelated goods."),

    mcq("p-xed-1", "xed", "practice", "Practice",
      "Cross-price elasticity of demand is calculated as:",
      [
        "%Δ quantity demanded of good A ÷ %Δ price of good B",
        "%Δ price of good B ÷ %Δ quantity demanded of good A",
        "%Δ quantity demanded of good A ÷ %Δ income",
        "%Δ supply of good A ÷ %Δ price of good B"
      ], 0,
      "XED = percentage change in quantity demanded of one good divided by the percentage change in the price of another good."),

    mcq("p-xed-2", "xed", "practice", "Practice",
      "The price of coffee rises by 10% and the quantity demanded of tea rises by 5%. The XED is:",
      ["−0.5, complements", "0.5, substitutes", "2.0, substitutes", "0, unrelated"], 1,
      "XED = +5% ÷ +10% = +0.5. A positive value means the goods are substitutes: coffee and tea move in the same direction."),

    mcq("p-xed-3", "xed", "practice", "Practice",
      "Printers and ink cartridges are likely to have:",
      ["A positive XED", "A negative XED", "Zero XED", "An infinite XED"], 1,
      "They are complements: if printers become more expensive, fewer printers are bought and demand for ink also falls, giving a negative XED."),

    mcq("p-xed-4", "xed", "practice", "Practice",
      "If the price of bread doubles and the quantity demanded of bicycles does not change, XED is:",
      ["−1", "1", "0", "Infinity"], 2,
      "No response in the bicycle market means XED = 0. The goods are unrelated, exactly like the bread-and-bicycles example in the slides."),

    /* ---------------- Price elasticity of supply (PES) ---------------- */
    mcq("s5q6", "pes", "slides", "S5 · Q6 / S6 · Q9",
      "When PES is equal to 1, it is referred to as:",
      ["Perfectly elastic", "Perfectly inelastic", "Unitary elastic", "Relatively inelastic"], 2,
      "PES = 1 means the percentage change in quantity supplied equals the percentage change in price: unitary elastic supply."),

    mcq("s5q11", "pes", "slides", "S5 · Q11 / S6 · Q28",
      "Which of the following would likely have a high PES?",
      ["Handcrafted jewelry", "Mass-produced electronics", "Rare vintage cars", "Fresh fish"], 1,
      "Mass-produced electronics can be expanded quickly when prices rise. Handcrafted, rare, and perishable goods face capacity, time, or storage limits, so their supply is less elastic."),

    mcq("s6q6", "pes", "slides", "S6 · Q6",
      "What does Price Elasticity of Supply measure?",
      [
        "The responsiveness of demand to a change in price",
        "The responsiveness of supply to a change in price",
        "The responsiveness of supply to a change in income",
        "The responsiveness of demand to a change in income"
      ], 1,
      "PES measures how much quantity supplied responds to a change in the good's own price."),

    mcq("s6q7", "pes", "slides", "S6 · Q7",
      "If PES for a product is less than 1, the supply is:",
      ["Elastic", "Inelastic", "Unitary", "Perfectly elastic"], 1,
      "PES < 1 means quantity supplied changes by a smaller percentage than price, so supply is inelastic."),

    mcq("s6q8", "pes", "slides", "S6 · Q8",
      "Which of the following goods is likely to have elastic supply?",
      ["Fresh produce", "Antique furniture", "Manufactured goods", "Unique artwork"], 2,
      "Manufactured goods can be produced in larger quantities when price rises. Fresh produce is seasonal, antiques are fixed in number, and unique artwork cannot be mass-produced."),

    mcq("s6q10", "pes", "slides", "S6 · Q10",
      "If the price of a good increases by 15% and the quantity supplied increases by 15%, the supply is:",
      ["Elastic", "Inelastic", "Unitary", "Perfectly inelastic"], 2,
      "PES = 15 ÷ 15 = 1, so supply is unitary elastic over this range."),

    mcq("s6q23", "pes", "slides", "S6 · Q23",
      "A horizontal supply curve indicates which type of elasticity?",
      ["Perfectly elastic supply", "Perfectly inelastic supply", "Elastic supply", "Inelastic supply"], 0,
      "A horizontal supply curve means producers will supply any quantity at the same price, so PES is infinite: perfectly elastic supply."),

    mcq("s6q27", "pes", "slides", "S6 · Q27",
      "When the quantity supplied is highly responsive to price changes, the supply is:",
      ["Elastic", "Inelastic", "Unitary", "Perfectly inelastic"], 0,
      "A strong quantity response means PES > 1, which is elastic supply."),

    mcq("p-pes-1", "pes", "practice", "Practice",
      "Price elasticity of supply is calculated as:",
      [
        "%Δ quantity supplied ÷ %Δ price",
        "%Δ price ÷ %Δ quantity supplied",
        "%Δ quantity supplied ÷ %Δ income",
        "%Δ quantity demanded ÷ %Δ price"
      ], 0,
      "PES = percentage change in quantity supplied divided by the percentage change in price."),

    mcq("p-pes-2", "pes", "practice", "Practice",
      "A vertical supply curve means:",
      [
        "Supply is perfectly elastic",
        "Supply is perfectly inelastic",
        "Supply is unitary elastic",
        "Supply is elastic"
      ], 1,
      "A vertical supply curve shows the same quantity supplied at every price, so PES = 0: perfectly inelastic supply."),

    mcq("p-pes-3", "pes", "practice", "Practice",
      "The price rises by 10% and quantity supplied rises by 25%. PES is:",
      ["0.4, inelastic", "1.0, unitary", "2.5, elastic", "25, perfectly elastic"], 2,
      "PES = 25 ÷ 10 = 2.5. Because PES > 1, supply is elastic and producers respond strongly to the price increase.")
  ];

  return { topics: TOPICS, questions };
})();
