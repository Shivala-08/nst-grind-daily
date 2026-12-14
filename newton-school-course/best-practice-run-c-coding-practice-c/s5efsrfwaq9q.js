static int BestRun(int[] results)
    {
        int max = results[0];
        int maxi = 0;
        for(int i = 0;i<results.Length;i++){
            if (results[i]>max){
                max = results[i];
                maxi = i;
            
            }
        }return maxi+1;
    }

    static int TotalResult(int[] results)
    {
        int tot = 0;
        for (int i = 0;i<results.Length;i++){
            tot += results[i];
        }return tot;
    }

    // ================================================================
    // QUICK DOCUMENTATION (read only, you do not need to change this)
    // ================================================================
    // Working with arrays
    // results.Length gives how many items the array has.
    // results[0] is the first item, results[results.Length - 1] is the last.
    //
    // Example:
    // int[] marks = { 4, 9, 2 };
    // int count = marks.Length;   // 3
    // int first = marks[0];       // 4