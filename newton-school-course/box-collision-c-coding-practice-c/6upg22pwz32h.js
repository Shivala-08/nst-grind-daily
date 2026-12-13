static bool IsColliding(int x1, int y1, int w1, int h1, int x2, int y2, int w2, int h2)
    {
        static bool IsColliding(int x1, int y1, int w1, int h1, int x2, int y2, int w2, int h2)
{
    int right1 = x1 + w1;
    int top1 = y1 + h1;
    int right2 = x2 + w2;
    int top2 = y2 + h2;

    bool overlapsX = x1 < right2 && x2 < right1;
    bool overlapsY = y1 < top2 && y2 < top1;

    return overlapsX && overlapsY;
}
    }

    // ================================================================
    // QUICK DOCUMENTATION (read only, you do not need to change this)
    // ================================================================
    // Combining conditions
    // && means "and": true only when both sides are true.
    // || means "or": true when at least one side is true.
    // Example: if (score > 50 && lives > 0) { ... }