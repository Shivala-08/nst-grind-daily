static int MinTeleports(int[] positions, int maxDist)
{
    int teleports = 0;
    int i = 0;
    while (i<positions.Length-1){
        int furthest = i;
        for(int j = i+1 ; j<positions.Length;j++){
            if (positions[j]-positions[i]<= maxDist){
                furthest = j;
            }else{
                break;
            }
        } 
    }return teleports;
}