static int SecondFastest(int[] laps)
    {
        int max = laps[0];
        int sec = laps[0];
        for (int i =0;i<laps.Length;i++){
            if (laps[i]<max){
                max = laps[i];
            }
            if (laps[i]<sec && laps[i]!=max){
                sec =laps[i];
            }
        }if(laps.length==1 ||laps[0]==laps[1] ){
            return -1;
        }else{
            return sec;
        }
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