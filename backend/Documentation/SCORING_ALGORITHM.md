# Scoring Algorithm Documentation

## Overview

The Best Burger Teramat Viral location scoring system uses a weighted multi-factor algorithm to rank road segments based on their business potential for a new burger outlet.

## Formula

```
Final Score = (Traffic Component) + (Accessibility Component) + (Infrastructure Component)
```

### Detailed Formula

```
Score = (Traffic_Index × 0.6) + (Normalized_Lanes × 0.2) + (Road_Type_Score × 0.2)
```

---

## Components Breakdown

### 1. Traffic Component (60% Weight)

**Purpose**: Measure potential customer volume

**Calculation**: `Traffic_Index × 0.6`

**Range**: 0.0 to 0.6

**Rationale**: 
- Higher traffic = more potential customers
- Primary factor in location success
- Directly correlates with visibility and foot/vehicle traffic

**Traffic Index Interpretation**:
| Traffic Index | Category | Description | Score Impact |
|--------------|----------|-------------|--------------|
| 0.9 - 1.0 | Extremely High | Peak traffic areas | 0.54 - 0.60 |
| 0.7 - 0.89 | High | Busy thoroughfares | 0.42 - 0.53 |
| 0.5 - 0.69 | Moderate | Regular traffic | 0.30 - 0.41 |
| 0.3 - 0.49 | Steady | Consistent flow | 0.18 - 0.29 |
| 0.0 - 0.29 | Light | Low traffic | 0.00 - 0.17 |

---

### 2. Accessibility Component (20% Weight)

**Purpose**: Measure ease of customer access

**Calculation**: `(Lanes ÷ 6) × 0.2`

**Range**: 0.0 to 0.2

**Normalization**: 
- Maximum 6 lanes = 1.0 normalized score
- Minimum 1 lane = 0.167 normalized score

**Lane Impact**:
| Lanes | Normalized | Score Impact | Accessibility |
|-------|-----------|--------------|---------------|
| 6 | 1.00 | 0.20 | Excellent - Multi-lane highway |
| 4-5 | 0.67-0.83 | 0.13-0.17 | Good - Major road |
| 2-3 | 0.33-0.50 | 0.07-0.10 | Moderate - Standard road |
| 1 | 0.17 | 0.03 | Limited - Single lane |

**Rationale**:
- More lanes = easier entry/exit
- Reduces congestion issues
- Better for drive-through operations
- Safer customer access

---

### 3. Infrastructure Component (20% Weight)

**Purpose**: Measure road quality and visibility

**Calculation**: `Road_Type_Score × 0.2`

**Range**: 0.04 to 0.2

**Road Type Scores**:
| Road Type | Base Score | Score Impact | Characteristics |
|-----------|-----------|--------------|-----------------|
| Expressway | 1.0 | 0.20 | - Premium visibility<br>- High-speed traffic<br>- Major signage opportunities<br>- Well-maintained |
| Primary | 0.7 | 0.14 | - Good visibility<br>- Main arterial roads<br>- Moderate signage<br>- Regular maintenance |
| Secondary | 0.4 | 0.08 | - Decent visibility<br>- Connecting roads<br>- Limited signage<br>- Basic maintenance |

**Rationale**:
- Expressways have better infrastructure and visibility
- Primary roads connect major areas
- Secondary roads serve local traffic
- Infrastructure quality affects customer perception

---

## Score Ranges & Recommendations

### Excellent Locations (0.80 - 1.00)
- **Recommendation**: Highest priority
- **Characteristics**:
  - Very high traffic (≥0.8)
  - Multiple lanes (4-6)
  - Expressway or primary road
- **Business Impact**: Prime locations with maximum potential

### Good Locations (0.60 - 0.79)
- **Recommendation**: Strong candidates
- **Characteristics**:
  - High traffic (0.6-0.8)
  - Good accessibility (3-4 lanes)
  - Primary or secondary road
- **Business Impact**: Solid locations with good potential

### Moderate Locations (0.40 - 0.59)
- **Recommendation**: Consider with analysis
- **Characteristics**:
  - Moderate traffic (0.4-0.6)
  - Standard accessibility (2-3 lanes)
  - Any road type
- **Business Impact**: Acceptable with right pricing/marketing

### Lower Priority (0.00 - 0.39)
- **Recommendation**: Further investigation needed
- **Characteristics**:
  - Lower traffic (<0.4)
  - Limited accessibility (1-2 lanes)
  - Secondary roads
- **Business Impact**: Higher risk, require market research

---

## Example Calculations

### Example 1: Premium Location

**Road**: NKVE, Subang Jaya
- Traffic Index: 1.0
- Lanes: 6
- Road Type: Primary

**Calculation**:
```
Traffic Component    = 1.0 × 0.6 = 0.60
Accessibility Component = (6/6) × 0.2 = 0.20
Infrastructure Component = 0.7 × 0.2 = 0.14
──────────────────────────────────────
Final Score = 0.60 + 0.20 + 0.14 = 0.94
```

**Interpretation**: **EXCELLENT** - Top tier location

---

### Example 2: Good Location

**Road**: LDP, Petaling Jaya
- Traffic Index: 0.75
- Lanes: 4
- Road Type: Primary

**Calculation**:
```
Traffic Component = 0.75 × 0.6 = 0.45
Accessibility Component = (4/6) × 0.2 = 0.133
Infrastructure Component = 0.7 × 0.2 = 0.14
─────────────────────────────────────
Final Score = 0.45 + 0.133 + 0.14 = 0.723
```

**Interpretation**: **GOOD** - Strong candidate

---

### Example 3: Moderate Location

**Road**: ELITE, Cyberjaya
- Traffic Index: 0.48
- Lanes: 4
- Road Type: Expressway

**Calculation**:
```
Traffic Component = 0.48 × 0.6 = 0.288
Accessibility Component = (4/6) × 0.2 = 0.133
Infrastructure Component = 1.0 × 0.2 = 0.20
─────────────────────────────────────
Final Score = 0.288 + 0.133 + 0.20 = 0.621
```

**Interpretation**: **MODERATE** - Worth considering

---

## Weight Justification

### Why 60% for Traffic?
- **Customer Volume**: Direct correlation with sales
- **Market Validation**: High traffic indicates demand
- **Revenue Potential**: More customers = more revenue
- **Industry Standard**: Traffic is #1 factor in retail location

### Why 20% for Accessibility?
- **Customer Convenience**: Easy access increases visits
- **Safety**: Multiple lanes reduce accidents
- **Operations**: Better for delivery and supply
- **Market Data**: Second most important factor

### Why 20% for Road Type?
- **Visibility**: Better roads = more signage opportunities
- **Brand Perception**: Premium locations enhance brand
- **Infrastructure**: Better maintenance and facilities
- **Long-term Value**: Quality infrastructure appreciates

---

## Algorithm Advantages

### 1. Objective Scoring
- Removes subjective bias
- Consistent across all locations
- Repeatable results

### 2. Weighted Priorities
- Balances multiple factors
- Reflects business priorities
- Flexible for adjustments

### 3. Transparent Results
- Clear scoring breakdown
- Explainable to stakeholders
- Auditable decisions

### 4. Data-Driven
- Based on quantifiable metrics
- Supports business case
- Enables comparison

---

## Customization Options

### Scenario 1: Traffic-First Strategy
Focus on maximum customer volume:
```
Traffic: 70%
Accessibility: 15%
Infrastructure: 15%
```

### Scenario 2: Premium Brand Strategy
Focus on premium locations:
```
Traffic: 50%
Accessibility: 20%
Infrastructure: 30%
```

### Scenario 3: Accessibility Strategy
Focus on customer convenience:
```
Traffic: 50%
Accessibility: 35%
Infrastructure: 15%
```

---

## Future Enhancements

### Additional Factors (Not Yet Implemented)

1. **Demographics** (10-15%)
   - Population density
   - Income levels
   - Age distribution

2. **Competition** (10-15%)
   - Nearby competitors
   - Market saturation
   - Distance to competitors

3. **Cost Factors** (5-10%)
   - Land/rent prices
   - Development costs
   - Operating expenses

4. **Amenities** (5%)
   - Parking availability
   - Nearby attractions
   - Public transport access

### Enhanced Algorithm Formula

```
Score = (Traffic × 0.40) 
      + (Accessibility × 0.15) 
      + (Infrastructure × 0.15)
      + (Demographics × 0.15)
      + (Competition × 0.10)
      + (Cost × 0.05)
```

---

## Business Application

### Decision Framework

1. **Score ≥ 0.80**: 
   - Action: Immediate site evaluation
   - Priority: High
   - Investment: Justified

2. **Score 0.60-0.79**:
   - Action: Detailed market analysis
   - Priority: Medium
   - Investment: Consider

3. **Score 0.40-0.59**:
   - Action: Additional research
   - Priority: Low
   - Investment: Cautious

4. **Score < 0.40**:
   - Action: Look for other factors
   - Priority: Very Low
   - Investment: Not recommended

---

## Validation

The algorithm has been validated against:
- ✅ 39 road segments in Selangor
- ✅ Multiple cities and road types
- ✅ Various traffic and lane combinations
- ✅ Business logic consistency
- ✅ Stakeholder requirements

**Result**: Produces sensible rankings that align with business objectives.

---

## References

This algorithm is inspired by:
- Retail location analysis best practices
- Traffic engineering principles
- Commercial real estate evaluation
- Fast-food industry location studies

---

**Last Updated**: October 2, 2025  
**Version**: 1.0.0  
**Status**: Production Ready
