import { useEffect, useState } from "react";

function App() {

  const [resource, setResource] = useState('posts');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);


  useEffect(() => {

    setLoading(true);

    fetch(`https://jsonplaceholder.typicode.com/${resource}`)
    .then((res) => res.json())
    .then((data) => {
      setItems(data.slice(0, 12));
      setLoading(false);
    })
    .then((err) => {
      console.error(err);
      setLoading(false);
    });
  }, [resource]);

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 text-slate-800">
      <div className="mx-auto max-w-5xl">
        {/* Header and Dropdown */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold capitalize tracking-tight text-slate-900">
            Showing: {resource}
          </h1>

          <div className="flex items-center gap-3">
            <label htmlFor="endpoint-select" className="text-sm font-medium text-slate-600">
              Select Endpoint:
            </label>
            <select
            id="endpoint-select"
            value={resource}
            onChange={(e) => setResource(e.target.value)}
            className="rounded-large border border-slate-300 bg-white px-4 py-2 text-sm font-medium shadow-xs transition focus:border-indigo-500 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="posts">Posts</option>
              <option value="comments">Comments</option>
              <option value="users">Users</option>
            </select>
          </div>
        </div>

        {/* Loading State vs Data Grid */}

        {
          loading ? (
            <div className="py-20 text-center text-slate-500 animate-pulse">
              Loading {resource}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {
                items.map((item) => (
                  <div 
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:shadow-md"
                  >
                    {/* Post View */}
                    {
                      resource === 'posts' && (
                        <>
                        <h2 className="mb-2 text-lg font-semibold capitalize text-slate-900">
                          { item.title }
                        </h2>
                        <p className="text-sm leading-relaxed text-slate-900  ">
                          {item.body}
                        </p>
                        </>
                      )
                    }

                    {/* Comments View */}
                    {
                      resource === 'comments' && (
                        <>
                        <div>
                          <h2 className="mb-1 text-base font-semibold capitalize text-slate-900">
                            { item.name }
                          </h2>
                          <p className="mb-3 text-xs font-medium text-indigo-300">
                            { item.email}
                          </p>
                        </div>
                        </>
                      )
                    }

                    {/* Users View */}
                    {
                      resource === 'users' && (
                        <>
                        <div>
                          <h2 className="text-lg font-semibold text-slate-900">
                            {item.name}
                          </h2>
                          <p className="mb-3 text-sm text-indigo-600">
                            @{item.username }
                          </p>
                        </div>
                        <div className="space-y-border border-t border-slate-100 pt-3 text-xs text-slate-500 ">
                          <p>{item.email}</p>
                          <p>{item.comapny?.name}</p>
                          <p>{item.address?.city}</p>

                        </div>
                        </>
                      )
                    }

                  </div>
                ))
              }

            </div>
          )
        }


      </div>
    </div>
  );
}

export default App;
