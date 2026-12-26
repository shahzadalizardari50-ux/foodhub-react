
function SearchBar({ search, setSearch }) {

  function handleSearch(event) {
    setSearch(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    alert(`You are searching for: ${search}`);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      console.log("You pressed the Enter key!");
    } else {
      console.log(`Key pressed: ${event.key}`);
    }
  }

  function handleKeyUp(event) {
    console.log(`Key released: ${event.key}`);
  }

  function handleFocus() {
    console.log("Search input is focused");
  }

  function handleBlur(event) {
    if (event.target.value.trim() === "") {
      console.log("Please enter a food name");
    } else {
      console.log("Search input completed");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex justify-center gap-3 p-6"
    >
      <input
        type="text"
        name="search"
        value={search}
        placeholder="Search your favourite food..."
        onChange={handleSearch}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className="w-full md:w-1/2 border border-gray-400 rounded-lg p-3"
      />

      <button
        type="submit"
        className="bg-orange-500 text-white px-6 py-3 rounded-lg"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
