static int GetPoints(int[] steps)
    {
        int count = 0;
        for(int i = 0; i<steps.Length;i++){
            if (steps[i]==0){
                count+=-1;
            }else if (steps[i]==1){
                count+=100;
                break;
            }else{
                count+=-50;
                break;
            }
        }return count;
    }

    // ================================================================
    // QUICK DOCUMENTATION (read only, you do not need to change this)
    // ================================================================
    // Arrays
    // steps.Length gives how many items the array has.
    // steps[0] is the first item. Positions start at 0.
    // Example: int[] marks = { 4, 9, 2 };
    //          marks.Length is 3, marks[1] is 9
    //
    // Stopping a loop early
    // Inside a loop, "break" stops the loop straight away.