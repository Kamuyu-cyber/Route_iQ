exports.optimizeRoute = async (req, res) => {
    try {
        const { startLocation, shops } = req.body;

        if (!startLocation || !shops || !Array.isArray(shops)) {
            return res.status(400).json({ error: 'Invalid input. Required: startLocation {lat, lng} and shops array.' });
        }

        // Greedy Nearest-Neighbor with Priority Weighting
        const optimizedOrder = [];
        let currentLocation = startLocation;
        let remainingShops = [...shops];

        while (remainingShops.length > 0) {
            let nextShopIndex = -1;
            let minScore = Infinity;

            for (let i = 0; i < remainingShops.length; i++) {
                const shop = remainingShops[i];
                const distance = getDistance(currentLocation, { lat: shop.lat, lng: shop.lng });
                
                // Scoring:
                // Base Priority: High=3, Medium=2, Low=1
                // We want to MINIMIZE distance / priority_weight
                // Or MAXIMIZE (Priority / Distance)
                // Let's use Score = Distance / (PriorityWeight + Bonus)
                
                const priorityWeight = getPriorityWeight(shop.priority);
                const lastVisitBonus = shop.daysSinceLastVisit > 7 ? 0.5 : 0;
                const oosBonus = shop.hasOOSFlag ? 0.5 : 0;
                
                const score = distance / (priorityWeight + lastVisitBonus + oosBonus);

                if (score < minScore) {
                    minScore = score;
                    nextShopIndex = i;
                }
            }

            if (nextShopIndex !== -1) {
                const [nextShop] = remainingShops.splice(nextShopIndex, 1);
                optimizedOrder.push(nextShop);
                currentLocation = { lat: nextShop.lat, lng: nextShop.lng };
            }
        }

        // Note: Live traffic routing via Google Routes API is planned for v2.
        res.json({ optimizedOrder });
    } catch (error) {
        console.error('Optimizer Error:', error);
        res.status(500).json({ error: 'Failed to optimize route' });
    }
};

function getDistance(loc1, loc2) {
    // Simple Euclidean distance for MVP (could use Haversine)
    return Math.sqrt(Math.pow(loc1.lat - loc2.lat, 2) + Math.pow(loc1.lng - loc2.lng, 2));
}

function getPriorityWeight(priority) {
    switch (priority) {
        case 'High': return 3;
        case 'Medium': return 2;
        case 'Low': return 1;
        default: return 1;
    }
}
