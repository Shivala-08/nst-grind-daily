static int MinTeleports(int[] positions, int maxDist)
{
    int teleports = 0;
    int i = 0;

    while (i < positions.Length - 1)
    {
        int furthest = i;

        // Find the farthest spot reachable from positions[i]
        for (int j = i + 1; j < positions.Length; j++)
        {
            if (positions[j] - positions[i] <= maxDist)
            {
                furthest = j;
            }
            else
            {
                break; // positions are sorted, so nothing further will fit
            }
        }

        // Couldn't move forward at all
        if (furthest == i)
        {
            return -1;
        }

        i = furthest;
        teleports++;
    }

    return teleports;
}