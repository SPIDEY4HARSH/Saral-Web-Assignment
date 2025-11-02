/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
   if (!Array.isArray(ranges) || ranges.length === 0) {
    return [];
  }

  const sorted = ranges.slice().sort((a, b) => a[0] - b[0]);

  const result = [];
  let [curStart, curEnd] = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    const [nextStart, nextEnd] = sorted[i];
    if ( nextStart <= curEnd + threshold ) {
      curEnd = Math.max(curEnd, nextEnd);
    } else {
      result.push([curStart, curEnd]);
      curStart = nextStart;
      curEnd = nextEnd;
    }
  }
  result.push([curStart, curEnd]);

  return result;
}

module.exports = {
	mergeTimeRanges
}