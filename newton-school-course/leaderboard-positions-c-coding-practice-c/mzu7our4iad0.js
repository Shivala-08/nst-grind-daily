static int[] GetPositions(int[] scores)
{
    int n = scores.Length;
    int[] positions = new int[n];

    for (int i = 0; i < n; i++)
    {
        int aheadCount = 0;

        for (int j = 0; j < n; j++)
        {
            if (scores[j] > scores[i])
            {
                aheadCount++;
            }
        }

        positions[i] = aheadCount + 1;
    }

    return positions;
}