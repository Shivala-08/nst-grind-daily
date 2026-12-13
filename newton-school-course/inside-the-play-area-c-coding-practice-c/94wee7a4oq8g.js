static string IsInside(int x, int z, int half)
    {
        if ((x>= -1 * half && x<=half) && (z>= -1 * half && z<=half)){
            return "Inside";
        } else{
            return "Outside";
        }
    }

    // ================================================================
    // QUICK DOCUMENTATION (read only, you do not need to change this)
    // ================================================================
    // Combining conditions
    // && means "and": true only when both sides are true.
    // || means "or": true when at least one side is true.
    // Example: if (score > 50 && lives > 0) { ... }