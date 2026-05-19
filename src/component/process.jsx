import { useState } from "react";
function Cards() {
  //table stage
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const invoiceDel = [
    {
      Id: "1",
      Patient: "sashank",
      Data: "body",
      Amount: "2000",
      Status: "paid",
      Actions: "sleep",
    },
    {
      Id: "2",
      Patient: "prakash",
      Data: "Emty",
      Amount: "3000",
      Status: "unpaid",
      Actions: "work",
    },
    {
      Id: "3",
      Patient: "hitish",
      Data: "emty",
      Amount: "2000",
      Status: "paid",
      Actions: "work",
    },
    {
      Id: "4",
      Patient: "santhu",
      Data: "body",
      Amount: "7000",
      Status: "unpaid",
      Actions: "work",
    },
    {
      Id: "5",
      Patient: "veerendra",
      Data: "emty",
      Amount: "4000",
      Status: "paid",
      Actions: "sleep",
    },
    {
      Id: "6",
      Patient: "syam satya",
      Data: "emty",
      Amount: "5000",
      Status: "unpaid",
      Actions: "sleep",
    },
  ];

  //search status && //status values
  const Totalser = invoiceDel.filter((item) => {
    const searchValue = search.toLowerCase();
    const totalser1 =
      item.Patient.toLowerCase().includes(searchValue) ||
      item.Id.toLowerCase().includes(searchValue) ||
      item.Amount.toLowerCase().includes(searchValue) ||
      item.Actions.toLowerCase().includes(searchValue);
    const totalsta =
      status === "All" || item.Status.toLowerCase() === status.toLowerCase();

    return totalser1 && totalsta;
  });
  return (
    <>
      <div className="col-md-6">
        <div className="bil">
          <span>Billing</span>
        </div>
      </div>
      <div className="col-md-6">
        <div className="but">
          <button>+ Create Invoice</button>
        </div>
      </div>
      <div className="col-md-3 mb-4">
        <div className="total">
          <div className="step1-1">
            <img src="" alt="" />
          </div>
          <div className="step1-2">
            <p>Total Invoices</p>
            <span>{Totalser.length}</span>
          </div>
        </div>
      </div>
      <div className="col-md-3 mb-4">
        <div className="paid">
          <div className="step2-1">
            <img src="" alt="" />
          </div>
          <div className="step2-2">
            <p>Paid Invoices</p>
            <span>{}</span>
          </div>
        </div>
      </div>
      <div className="col-md-3 mb-4">
        <div className="pending">
          <div className="step3-1">
            <img src="" alt="" />
          </div>
          <div className="step3-2">
            <p>Pending Invoices</p>
            <span>{}</span>
          </div>
        </div>
      </div>
      <div className="col-md-3 mb-4">
        <div className="over">
          <div className="step4-1">
            <img src="" alt="" />
          </div>
          <div className="step4-2">
            <p>Overdue Invoices</p>
            <span>{}</span>
          </div>
        </div>
      </div>
      <div className="col-md-6">
        <div className="search">
          <input
            type="search"
            name="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            id="search"
            placeholder="search Invoices.."
            required
          />
        </div>
      </div>
      <div className="col-md-6">
        <div className="status">
          <select
            name="status"
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="paid">paid</option>
            <option value="unpaid">unpaid</option>
            <option value="other">other</option>
          </select>
        </div>
      </div>
      <div className="col-md-12">
        <div className="table">
          <tr className="thea-data">
            <th>Invoice Id</th>
            <th>Patient</th>
            <th>Date</th>
            <th>Account</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
          {Totalser.map((item, index) => (
            <tr className="row-data" key={index}>
              <td>{item.Id}</td>
              <td>{item.Patient}</td>
              <td>{item.Data}</td>
              <td>{item.Amount}</td>
              <td>{item.Status}</td>
              <td>{item.Actions}</td>
            </tr>
          ))}
        </div>
      </div>
    </>
  );
}
export default Cards;
