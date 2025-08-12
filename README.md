# Slot Machine Simulator

A TypeScript-based slot machine simulation engine with configurable reels, paylines, and payout calculations.

## Usage

### Single Spin

Spin the slot machine once and view the result:

```bash
pnpm start
```

This will display:

-   The 3x5 slot machine grid
-   Payout breakdown for each line
-   Total payout amount
-   Reel positions

### Simulation

Run multiple spins for statistical analysis:

```bash
pnpm sim [number]
```

**Parameters:**

-   `number` (optional): Number of spins to perform
-   **Default**: 1000 spins

**Examples:**

```bash
pnpm sim 5000    # Run 5,000 spins
pnpm sim         # Run 1,000 spins (default)
```

This will show:

-   Total number of iterations
-   Average payout per spin
-   Execution time

## Installation

```bash
# Install dependencies
pnpm install

# Run a single spin
pnpm start

# Run simulation
pnpm sim 10000
```

## Configuration

The slot machine is configured in `configuration.ts` with:

-   **5 reels** with 3 visible rows each
-   **9 different symbols** (1-9) with varying payout tables
-   **5 paylines** including straight lines and zigzag patterns
-   Customizable symbol arrangements on each reel
