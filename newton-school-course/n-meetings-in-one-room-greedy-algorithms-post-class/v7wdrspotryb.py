def max_meetings(start, end):
    # Pair each meeting as (end_time, start_time) and sort by earliest end time
    meetings = sorted(zip(end, start))

    count = 0
    last_end = float("-inf")

    for end_time, start_time in meetings:
        # Strict inequality because start time cannot equal previous end time
        if start_time > last_end:
            count += 1
            last_end = end_time

    return count