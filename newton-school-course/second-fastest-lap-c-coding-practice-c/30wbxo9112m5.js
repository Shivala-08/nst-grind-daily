static int SecondFastest(int[] laps){
    Array.Sort(laps);
    for (int i = 0;i<laps.Length;i++){
        if (laps[i]!=laps[0]){
            return laps[i];
        }
    }return -1
    }
     {
        Array.Sort(laps);
        for (int i = 1; i < laps.Length; i++)
{
    if (laps[i] != laps[0])
    {
        return laps[i];
    }
}

return -1;
    }



    // ================================================================
    // QUICK DOCUMENTATION (read only, you do not need to change this)
    // ================================================================
    // Arrays
    // laps.Length gives how many items the array has.
    // laps[0] is the first item. Positions start at 0.
    // Example: int[] marks = { 4, 9, 2 };
    //          marks.Length is 3, marks[1] is 9
    //
    // Combining conditions
    // && means "and": true only when both sides are true.
    // || means "or": true when at least one side is true.
    // Example: if (score > 50 && lives > 0) { ... }