function ComparisonTable({ movieA, movieB }) {
  const getNumericMetric = (movie, metric) => {
    const value = Number(movie[metric]);
    return Number.isFinite(value) ? value : null;
  };

  const getReleaseTime = (movie) => {
    if (!movie.release_date) return null;
    const time = new Date(movie.release_date).getTime();
    return Number.isNaN(time) ? null : time;
  };

  const getWinner = (metric) => {
    if (metric === "release_date") {
      const aValue = getReleaseTime(movieA);
      const bValue = getReleaseTime(movieB);
      if (aValue === null || bValue === null || aValue === bValue) return "tie";
      return aValue > bValue ? "A" : "B";
    }

    const aValue = getNumericMetric(movieA, metric);
    const bValue = getNumericMetric(movieB, metric);
    if (aValue === null || bValue === null || aValue === bValue) return "tie";
    return aValue > bValue ? "A" : "B";
  };

  const renderValueCell = (value, winner, side) => (
    <td className={winner === side ? "winner-cell" : ""}>
      {value}
      {winner === side && <span className="winner-badge">Winner</span>}
      {winner === "tie" && <span className="tie-badge">Tie</span>}
    </td>
  );

  const ratingWinner = getWinner("vote_average");
  const popularityWinner = getWinner("popularity");
  const releaseWinner = getWinner("release_date");
  const voteCountWinner = getWinner("vote_count");

  return (
    <div className="table-wrap">
      <h2 className="section-title">Comparison Table</h2>
      <div className="table-scroll">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Metric</th>
              <th>{movieA.title}</th>
              <th>{movieB.title}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Title</td>
              <td>{movieA.title}</td>
              <td>{movieB.title}</td>
            </tr>
            <tr>
              <td>Rating</td>
              {renderValueCell(movieA.vote_average, ratingWinner, "A")}
              {renderValueCell(movieB.vote_average, ratingWinner, "B")}
            </tr>
            <tr>
              <td>Popularity</td>
              {renderValueCell(movieA.popularity, popularityWinner, "A")}
              {renderValueCell(movieB.popularity, popularityWinner, "B")}
            </tr>
            <tr>
              <td>Release Date</td>
              {renderValueCell(movieA.release_date || "N/A", releaseWinner, "A")}
              {renderValueCell(movieB.release_date || "N/A", releaseWinner, "B")}
            </tr>
            <tr>
              <td>Vote Count</td>
              {renderValueCell(movieA.vote_count, voteCountWinner, "A")}
              {renderValueCell(movieB.vote_count, voteCountWinner, "B")}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ComparisonTable;
