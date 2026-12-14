static int LongestStreak(int[] shots)
    {
        int count = 0;
        int max = 0;
        for (int i =0;i<shots.Length;i++){
            if (shots[i]==1){
                count+=1;
                if (count>max){
                    max = count;
                }
            }else{
                count = 0;
            }
        }return count;
    }

    // ================================================================
    // QUICK DOCUMENTATION (read only, you do not need to change this)
    // ================================================================
    // Arrays
    // shots.Length gives how many items the array has.
    // shots[0] is the first item. Positions start at 0.
    // Example: int[] marks = { 4, 9, 2 };
    //          marks.Length is 3, marks[1] is 9