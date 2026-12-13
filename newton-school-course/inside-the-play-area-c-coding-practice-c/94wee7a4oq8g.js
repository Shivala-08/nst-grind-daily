static bool IsInside(int x, int z, int half)
{
    return (x >= -half && x <= half) && (z >= -half && z <= half);
}