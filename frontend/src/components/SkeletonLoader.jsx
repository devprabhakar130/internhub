const SkeletonLoader = ({ count = 1, type = 'card' }) => {
  if (type === 'card') {
    return (
      <>
        {Array.from({ length: count }).map((_, idx) => (
          <div key={idx} className="card animate-pulse">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                <div>
                  <div className="h-5 bg-gray-200 rounded w-32 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-24"></div>
                </div>
              </div>
            </div>
            <div className="mb-4">
              <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-20 mb-2"></div>
              <div className="h-5 bg-gray-200 rounded w-24"></div>
            </div>
            <div className="pt-4 border-t border-gray-200">
              <div className="h-10 bg-gray-200 rounded w-full"></div>
            </div>
          </div>
        ))}
      </>
    );
  }

  if (type === 'table') {
    return (
      <>
        {Array.from({ length: count }).map((_, idx) => (
          <tr key={idx} className="animate-pulse">
            <td className="py-4 pl-4 pr-3">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-200 rounded-lg mr-3"></div>
                <div className="h-4 bg-gray-200 rounded w-24"></div>
              </div>
            </td>
            <td className="px-3 py-4">
              <div className="h-4 bg-gray-200 rounded w-32"></div>
            </td>
            <td className="px-3 py-4">
              <div className="h-6 bg-gray-200 rounded w-16"></div>
            </td>
            <td className="px-3 py-4">
              <div className="h-6 bg-gray-200 rounded w-20"></div>
            </td>
            <td className="px-3 py-4">
              <div className="h-4 bg-gray-200 rounded w-24"></div>
            </td>
          </tr>
        ))}
      </>
    );
  }

  return null;
};

export default SkeletonLoader;
